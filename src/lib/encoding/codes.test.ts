import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { emptyGearBuild } from '../domain/gear';
import { emptyModBuild } from '../domain/mods';
import { buildParts, countCodes, parseBuild, parseGear } from './codes';

describe('mods part', () => {
  it('reads one position per category, 00 for empty', () => {
    expect(parseBuild('b4a400m1')).toEqual({
      build: { muzzles: 'b4', sights: 'a4', springs: null, grips: 'm1' },
      bad: false,
    });
  });

  it('empties only an invalid position', () => {
    expect(parseBuild('zz000000m3')).toMatchObject({ bad: true });
    expect(parseBuild('zza40000')).toEqual({ build: { ...emptyModBuild(), sights: 'a4' }, bad: true });
    expect(parseBuild('\na4000000'.slice(0, 8))).toEqual({ build: emptyModBuild(), bad: true });
    expect(parseBuild('a5000000')).toMatchObject({ build: emptyModBuild(), bad: true });
  });

  it('empties every category when the length is wrong', () => {
    expect(parseBuild('a400')).toEqual({ build: emptyModBuild(), bad: true });
  });

  it('round-trips through the link', () => {
    const { build } = parseBuild('b4a400m1');
    expect(buildParts(catalog, build, emptyGearBuild()).mods).toBe('b4a400m1');
  });
});

describe('gear part', () => {
  it('reads the spec example: Tactical Optics at Mythic, Tactical Gloves at Divine', () => {
    const { gear, bad } = parseGear(catalog, 'lynx', 'sniper', 'c45000c4b000000000000000000');
    expect(bad).toBe(false);
    expect(gear.head).toEqual({ piece: 'tacticalOptics', rank: 'mythic' });
    expect(gear.arm).toEqual({ piece: 'tacticalGloves', rank: 'divine' });
    expect(gear.body).toBeNull();
  });

  it("resolves a set code among the hero's own pieces: Arnie's squad injector at Divine", () => {
    const { gear, bad } = parseGear(catalog, 'arnie', 'enforcer', '000000000000000000s1b000000');
    expect(bad).toBe(false);
    expect(gear.injector).toEqual({ piece: 'arniePrototypeHInjector', rank: 'divine' });
  });

  it("rejects a code the hero can't wear in that slot", () => {
    // Lynx has no Arnie squad pieces, and s1 means Lynx's own squad set.
    const lynxSquad = parseGear(catalog, 'lynx', 'sniper', '000000000000000000s1b000000');
    expect(lynxSquad.gear.injector?.piece).not.toBe('arniePrototypeHInjector');
    expect(parseGear(catalog, 'lynx', 'sniper', 'c95000000000000000000000000')).toMatchObject({ bad: true });
  });

  it('rejects rank 0 and ranks above b', () => {
    expect(parseGear(catalog, 'lynx', 'sniper', 'c40000000000000000000000000').bad).toBe(true);
    expect(parseGear(catalog, 'lynx', 'sniper', 'c4c000000000000000000000000').bad).toBe(true);
  });

  it('empties all gear when the length is wrong', () => {
    expect(parseGear(catalog, 'lynx', 'sniper', 'c45')).toEqual({ gear: emptyGearBuild(), bad: true });
  });

  it('round-trips through the link', () => {
    const str = 'c45000c4b000000000000000000';
    const { gear } = parseGear(catalog, 'lynx', 'sniper', str);
    expect(buildParts(catalog, emptyModBuild(), gear).gear).toBe(str);
  });
});

describe('countCodes', () => {
  it('counts the mods and gear slots filled', () => {
    expect(countCodes({ mods: 'a4000000', gear: '000000c1b000000000000000000' })).toEqual({ mods: 1, gear: 1 });
  });

  it("has no counts for codes that aren't a whole build's", () => {
    expect(countCodes({ mods: 'a4', gear: '' })).toBeNull();
  });
});
