import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { packBuild, packCollection, unpackBuild, unpackCollection } from './pack';
import type { BuildCodes } from './codes';

const order = catalog.roster.linkOrder;
const NO_GEAR = '0'.repeat(27);
const empty: BuildCodes = { mods: '00000000', gear: NO_GEAR };

/** A repeatable random number below n. */
let seed = 1;
const below = (n: number): number => {
  seed = (seed * 48271) % 2147483647;
  return seed % n;
};
const pick = (list: string[]): string => list[below(list.length)];
const POSITIONS = ['00', ...['a', 'b', 'c'].flatMap((l) => ['1', '2', '3', '4'].map((t) => l + t)), 'm1', 'm2'];
const anyRank = () => (1 + below(11)).toString(16);
const anyBuild = (rank = anyRank): BuildCodes => ({
  mods: Array.from({ length: 4 }, () => pick(POSITIONS)).join(''),
  gear: Array.from({ length: 9 }, (_, i) => {
    const piece = pick(i < 6 ? ['', 'c1', 'c2', 'c3', 'c4', 'c5', 'w1', 'p1'] : ['', 's1']);
    return piece ? piece + rank() : '000';
  }).join(''),
});

describe('packed builds', () => {
  // Links people have already shared. If this test fails, the change breaks them: see the top of pack.ts.
  it('never change', () => {
    const shared: [string, BuildCodes][] = [
      ['A', { mods: 'a4000000', gear: NO_GEAR }],
      ['4PW', { mods: 'b4a4c4m1', gear: NO_GEAR }],
      ['n1O', { mods: '00000000', gear: '000000000000000000s1b000000' }],
      ['5hiKnvwULs5', { mods: 'c4b3b3a4', gear: 'p15p15p15c2bc1ap15s12s13s15' }],
      ['1WeMmcDj', { mods: 'm1m2b4a4', gear: 'p1bp1bw1bw1bc3bc5bs1bs1bs1b' }],
    ];
    expect(shared.map(([, codes]) => packBuild(codes))).toEqual(shared.map(([code]) => code));
    expect(shared.map(([code]) => unpackBuild(code))).toEqual(shared.map(([, codes]) => codes));
    const [lynx, arnie] = [shared[4][1], shared[0][1]];
    const builds = new Map([
      ['arnie', arnie],
      ['lynx', lynx],
    ]);
    expect(packCollection(order, builds)).toBe('5AGCYV6UNZd8ie');
    expect(unpackCollection(order, '5AGCYV6UNZd8ie')).toEqual(builds);
  });

  it('open the build they were made from', () => {
    for (let i = 0; i < 3000; i++) {
      const codes = anyBuild();
      const code = packBuild(codes);
      expect(unpackBuild(code) ?? empty).toEqual(codes);
      expect(code.length).toBeLessThanOrEqual(17);
    }
  });

  it('are empty for an empty build', () => {
    expect(packBuild(empty)).toBe('');
  });

  it('reject text that is not one', () => {
    for (const str of ['', '0', '0a', 'a-b', 'a.b', 'é', 'z'.repeat(30)]) expect(unpackBuild(str)).toBeNull();
  });

  it('refuse a code the format has no room for', () => {
    expect(() => packBuild({ mods: '00000000', gear: `c61${'0'.repeat(24)}` })).toThrow('no room for the code "c6"');
  });
});

describe('packed collections', () => {
  const full = (rank?: () => string) => new Map(order.map((id) => [id, anyBuild(rank)]));

  it('open the builds they were made from', () => {
    for (let i = 0; i < 20; i++) {
      const builds = new Map([...full()].filter(() => below(3)));
      expect(unpackCollection(order, packCollection(order, builds))).toEqual(builds);
    }
  });

  // Shared links count on this order: a new hero goes after vi.
  it('store the heroes in an order that never changes', () => {
    expect(order.slice(0, 37).join(' ')).toBe(
      'alice alter angel arnie bastion bertha blizzard blot bonnie cyclops doc dragoon firefly flynt freddie ghost graviel hurricane jackie kwon levi leviathan lynx mirage molly ramsay raven satoshi scratch shenji slayer smog sparkle stalker tess twinkle vi',
    );
  });

  it('still open after heroes are added at the end of the order', () => {
    const builds = full();
    expect(unpackCollection([...order, 'new1', 'new2'], packCollection(order, builds))).toEqual(builds);
  });

  it('fit every hero into a chat message', () => {
    expect(packCollection(order, full()).length).toBeLessThan(600);
  });
});
