import { afterEach, describe, expect, it } from 'vitest';
import { vi } from 'vitest';
import { stubStorage } from '../../test/memoryStorage';
import { GearRankMemory, RANKS_KEY } from './gearRanks';
import { readJSON, readString, storageAvailable, writeStringQuietly } from './local';
import { loadCombinedView, storeCombinedView } from './prefs';
import { loadSaved, removeSaved, saveKey, storeBuild } from './savedBuilds';

afterEach(() => vi.unstubAllGlobals());

const parts = { mods: 'a4000000', gear: '000000c1b000000000000000000' };

describe('saved builds', () => {
  it('saves and loads a build with the link version and tier', () => {
    const data = stubStorage();
    storeBuild('lynx', parts, 'divine');
    expect(JSON.parse(data.get(saveKey('lynx'))!)).toEqual({ v: 'a', tier: 'divine', ...parts });
    expect(loadSaved('lynx')).toEqual({ v: 'a', tier: 'divine', ...parts });
    removeSaved('lynx');
    expect(loadSaved('lynx')).toBeNull();
  });

  it('ignores entries of another version or shape', () => {
    const data = stubStorage();
    data.set(saveKey('lynx'), JSON.stringify({ v: 'b', mods: 'a4000000', gear: '' }));
    expect(loadSaved('lynx')).toBeNull();
    data.set(saveKey('lynx'), JSON.stringify({ v: 'a', mods: 1 }));
    expect(loadSaved('lynx')).toBeNull();
    data.set(saveKey('lynx'), '{not json');
    expect(loadSaved('lynx')).toBeNull();
  });

  it('drops an unknown tier from old entries', () => {
    const data = stubStorage();
    data.set(saveKey('lynx'), JSON.stringify({ v: 'a', ...parts, tier: 'epic' }));
    expect(loadSaved('lynx')?.tier).toBeNull();
  });

  it('throws when the browser refuses storage, so the page can say so', () => {
    stubStorage({ refuse: true });
    expect(storageAvailable()).toBe(false);
    expect(() => storeBuild('lynx', parts, null)).toThrow();
    expect(loadSaved('lynx')).toBeNull();
  });
});

describe('remembered gear ranks', () => {
  it('remembers clicked ranks for known pieces only', () => {
    const data = stubStorage();
    data.set(RANKS_KEY, JSON.stringify({ v: 1, ranks: { a: 'epic', gone: 'rare', b: 'nope' } }));
    const memory = new GearRankMemory((id) => id === 'a' || id === 'b' || id === 'c');
    expect(memory.all()).toEqual({ a: 'epic' });
    memory.remember('c', 'divine');
    expect(memory.get('c')).toBe('divine');
    expect(JSON.parse(data.get(RANKS_KEY)!)).toEqual({ v: 1, ranks: { a: 'epic', c: 'divine' } });
  });

  it('ignores another version and keeps ranks for the visit when storage is off', () => {
    const data = stubStorage();
    data.set(RANKS_KEY, JSON.stringify({ v: 2, ranks: { a: 'epic' } }));
    expect(new GearRankMemory(() => true).all()).toEqual({});
    stubStorage({ refuse: true });
    const memory = new GearRankMemory(() => true);
    memory.remember('a', 'rare');
    expect(memory.get('a')).toBe('rare');
  });
});

describe('preferences and the storage wrapper', () => {
  it('keeps the combined view, defaulting to the hero screen', () => {
    stubStorage();
    expect(loadCombinedView()).toBe('screen');
    storeCombinedView('changes');
    expect(loadCombinedView()).toBe('changes');
  });

  it('reads nothing and writes quietly when storage throws', () => {
    vi.stubGlobal('localStorage', {
      getItem: () => {
        throw new Error('off');
      },
      setItem: () => {
        throw new Error('off');
      },
    });
    expect(readJSON('x')).toBeNull();
    expect(readString('x')).toBeNull();
    expect(() => writeStringQuietly('x', 'y')).not.toThrow();
  });
});
