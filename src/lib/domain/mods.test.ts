import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { hero } from '../../test/heroes';
import type { Position } from './constants';
import {
  coilsOf,
  dirClass,
  emptyModBuild,
  isComplete,
  lineLabel,
  modAt,
  modUnits,
  pathTo,
  statDirections,
  sumEffects,
  tierOf,
  unlockPath,
} from './mods';

const coils = catalog.coilsByTier;

describe('unlock path and Coil costs (spec: Unlocking)', () => {
  it('costs 100, 50, 150 and 250 by tier, 500 for a Mythic mod', () => {
    expect(coils).toEqual({ I: 100, II: 50, III: 150, IV: 250, Mythic: 500 });
  });

  it('needs the previous tiers of the line', () => {
    expect(pathTo('a1')).toEqual(['a1']);
    expect(pathTo('b3')).toEqual(['b1', 'b2', 'b3']);
  });

  it('costs 550 for a whole line', () => {
    expect(coilsOf(pathTo('c4'), coils)).toBe(550);
  });

  it('needs tier IV in all three lines for a Mythic mod: 13 mods, 2,150 Coils', () => {
    const path = pathTo('m1');
    expect(path).toHaveLength(13);
    expect(path).toContain('a4');
    expect(path).toContain('c4');
    expect(coilsOf(path, coils)).toBe(2150);
  });

  it('costs 2,650 for a whole category and 10,600 for a whole weapon', () => {
    const category = coilsOf([...pathTo('m1'), 'm2'], coils);
    expect(category).toBe(2650);
    expect(category * 4).toBe(10600);
  });

  it('sums the unlock path per category for a build', () => {
    const build = { ...emptyModBuild(), muzzles: 'b4' as Position, grips: 'm2' as Position };
    const up = unlockPath(build, coils);
    expect(up.perCategory.muzzles).toEqual({ mods: 4, coils: 550 });
    expect(up.perCategory.sights).toEqual({ mods: 0, coils: 0 });
    expect(up.perCategory.grips).toEqual({ mods: 13, coils: 2150 });
    expect(up).toMatchObject({ mods: 17, coils: 2700 });
  });
});

describe('positions', () => {
  it('names tiers and lines', () => {
    expect(tierOf('a1')).toBe('I');
    expect(tierOf('c4')).toBe('IV');
    expect(tierOf('m2')).toBe('Mythic');
    expect(lineLabel('a2')).toBe('Left line');
    expect(lineLabel('b2')).toBe('Middle line');
    expect(lineLabel('c2')).toBe('Right line');
    expect(lineLabel('m1')).toBe('Left Mythic');
    expect(lineLabel('m2')).toBe('Right Mythic');
  });

  it('finds the mod at a position in the hero file', async () => {
    const lynx = await hero('lynx');
    expect(modAt(lynx, 'muzzles', 'a4').name).toBe('Slateburn IV');
    expect(modAt(lynx, 'muzzles', 'a4').tier).toBe('IV');
    expect(modAt(lynx, 'muzzles', 'm1').tier).toBe('Mythic');
  });

  it('opens only heroes with complete data', () => {
    expect(isComplete({ id: 'x', name: 'X', class: 'scout', faction: 'pyro', mods: 'complete' })).toBe(true);
    expect(isComplete({ id: 'x', name: 'X', class: 'scout', faction: 'pyro', mods: 'partial' })).toBe(false);
  });
});

describe('summed effects', () => {
  it('adds up effects on the same stat', async () => {
    const lynx = await hero('lynx');
    const build = { ...emptyModBuild(), muzzles: 'a4' as Position };
    expect(sumEffects(lynx, build).get('firingRange')).toBe(18);
    // Every equipped mod's modifications are counted, and the same stat adds up.
    const full = { muzzles: 'm1', sights: 'm1', springs: 'm1', grips: 'm1' } as const;
    const expected = new Map<string, number>();
    for (const cat of ['muzzles', 'sights', 'springs', 'grips'] as const) {
      for (const m of modAt(lynx, cat, 'm1').modifications) expected.set(m.stat, (expected.get(m.stat) ?? 0) + m.value);
    }
    expect(sumEffects(lynx, full)).toEqual(expected);
  });

  it('is empty without mods', async () => {
    expect(sumEffects(await hero('kwon'), emptyModBuild()).size).toBe(0);
  });
});

describe('directions and units', () => {
  it('reads whether a higher value helps from the impact of the mods', async () => {
    const lynx = await hero('lynx');
    const dirs = statDirections(lynx);
    expect(dirs.firingRange).toBe('up');
    expect(dirs.armorDronesDamageModifier).toBe('up');
  });

  it('colours a value by direction', () => {
    const dirs = { firingRange: 'up', reloadTime: 'down', odd: null } as const;
    expect(dirClass(dirs, 'firingRange', 5)).toBe('good');
    expect(dirClass(dirs, 'firingRange', -5)).toBe('bad');
    expect(dirClass(dirs, 'reloadTime', -5)).toBe('good');
    expect(dirClass(dirs, 'odd', 5)).toBe('');
    expect(dirClass(dirs, 'firingRange', 0)).toBe('zero');
  });

  it("keeps a hero's own unit for a stat (Mirage's fixed spread)", async () => {
    expect(modUnits(await hero('mirage')).fireSpreadMoving).toBe('fixed');
    expect(modUnits(await hero('lynx')).firingRange).toBe('fixed');
  });
});
