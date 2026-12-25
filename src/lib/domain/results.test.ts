import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import type { Hero } from '../data/types';
import { hero } from '../../test/heroes';
import { parseBuild, parseGear } from '../encoding/codes';
import { emptyGearBuild } from './gear';
import { emptyModBuild } from './mods';
import {
  applyChanges,
  availableTiers,
  baseTier,
  baseTierId,
  rowResults,
  rowsOf,
  statResult,
  statSources,
  weaponRow,
  type BuildCtx,
} from './results';

const ctxFor = async (
  id: string,
  mods: string,
  gear: string,
  tierPick: BuildCtx['tierPick'] = null,
): Promise<BuildCtx> => {
  const h = await hero(id);
  return {
    catalog,
    hero: h,
    build: parseBuild(mods).build,
    gear: parseGear(catalog, h.id, h.class, gear).gear,
    tierPick,
  };
};

describe('base tier', () => {
  it('opens on Divine when a hero has both, and switches to Immortal', async () => {
    const arnie = await hero('arnie');
    expect(availableTiers(arnie)).toEqual(['divine', 'immortal']);
    expect(baseTierId(arnie, null)).toBe('divine');
    expect(baseTierId(arnie, 'immortal')).toBe('immortal');
    expect(baseTier(arnie, 'immortal')?.hero.health).toBe(2140);
  });

  it('falls back to the tier the hero has', async () => {
    const twinkle = await hero('twinkle');
    const divineOnly = { ...twinkle, tiers: { divine: twinkle.tiers!.divine } } as Hero;
    expect(baseTierId(divineOnly, 'immortal')).toBe('divine');
    const bare = { ...twinkle, tiers: undefined } as Hero;
    expect(baseTierId(bare, null)).toBeNull();
    expect(baseTier(bare, null)).toBeNull();
  });
});

describe('applyChanges', () => {
  const pct = (value: number) => ({ unit: 'percentage' as const, value, from: 'x' });
  const fixed = (value: number) => ({ unit: 'fixed' as const, value, from: 'x' });

  it('multiplies each percentage on its own, then adds fixed changes', () => {
    const r = applyChanges(2140, 'health', [fixed(10), pct(13), pct(9)]);
    expect(r.value).toBe(Math.round(2140 * 1.13 * 1.09 + 10));
    expect(r.formula).toBe('2,140 × 1.13 × 1.09 + 10 = 2,645.84 → 2,646');
  });

  it('multiplies a modifier: ×0.50 with +8% is ×0.54', () => {
    const r = applyChanges(0.5, 'healthDamageModifier', [pct(8)]);
    expect(r.value).toBe(0.54);
    expect(r.formula).toBe('×0.50 × 1.08 = 0.54 → ×0.54');
  });

  it('cuts speeds off instead of rounding them (Twinkle: 187 and 75 with +9%)', () => {
    expect(applyChanges(187, 'movementSpeed', [pct(9)]).value).toBe(203);
    expect(applyChanges(75, 'movementSpeedAiming', [pct(9)]).value).toBe(81);
  });

  it('writes a negative fixed change with a minus sign', () => {
    expect(applyChanges(8, 'reloadTime', [fixed(-0.5)]).formula).toBe('8.0 − 0.5 → 7.5');
  });
});

describe('statResult', () => {
  it('raises Damage per pellet and Damage per Shot as rounded damage × pellets (Arnie, Immortal)', async () => {
    const ctx = await ctxFor('arnie', '00000000', '000000000000000000000000s1b', 'immortal');
    const r = statResult(ctx, 'weaponDamage', statSources(ctx).get('weaponDamage')!);
    if (r.why !== undefined) throw new Error(r.why);
    expect(r.lines.map((l) => [l.row, l.base, l.value])).toEqual([
      ['damage', 262, 288],
      ['damagePerShot', 2620, 2880],
    ]);
    expect(r.lines[1].formula).toBe('288 × 10 pellets = 2,880');
    expect(r.from).toBe("Arnie's Prototype D Exploder (Divine, works as Immortal): +10%");
  });

  it('raises both Armor and Armor Value with Armor %', async () => {
    const ctx = await ctxFor('arnie', '00000000', '000000000000000000000s1b000', 'immortal');
    const r = statResult(ctx, 'armor', statSources(ctx).get('armor')!);
    if (r.why !== undefined) throw new Error(r.why);
    expect(r.lines.map((l) => [l.row, l.label, l.value])).toEqual([
      ['armor', 'Armor', 1569],
      ['armorValue', 'Armor Value', 1569],
    ]);
  });

  it('works out a stat with one value per mode per mode (Lynx)', async () => {
    const ctx = await ctxFor('lynx', 'a4000000', '');
    const r = statResult(ctx, 'firingRange', statSources(ctx).get('firingRange')!);
    if (r.why !== undefined) throw new Error(r.why);
    const base = weaponRow(baseTier(ctx.hero, null)!, 'firingRange');
    const add = (b: number) => b + 18;
    expect(r.lines[0].value).toEqual(Array.isArray(base) ? base.map(add) : add(base as number));
  });

  it('explains why a result is missing', async () => {
    const ctx = await ctxFor('arnie', '00000000', '');
    const src = [{ unit: 'percentage' as const, value: 5, from: 'x' }];
    expect(statResult(ctx, 'healthRegen', src)).toEqual({
      why: "No base value: the hero screen doesn't show this stat.",
    });
    const bare = { ...ctx, hero: { ...ctx.hero, tiers: undefined } as Hero };
    expect(statResult(bare, 'health', src)).toEqual({ why: 'No Immortal or Divine base values for Arnie yet.' });
    const lynx = await ctxFor('lynx', '', '');
    const nullRow = Object.values(baseTier(lynx.hero, null)!.weapon)
      .flatMap((g) => Object.entries(g))
      .find(([, v]) => v === null);
    if (nullRow) {
      expect(statResult(lynx, nullRow[0] as 'reloadTime', src)).toEqual({
        why: 'This weapon has no such value: the game shows —.',
      });
    }
  });

  it('scales the aiming speed with a movement speed percentage', async () => {
    const ctx = await ctxFor('twinkle', '', '');
    const withSpeed: BuildCtx = {
      ...ctx,
      catalog: {
        ...catalog,
        pieceById: {
          ...catalog.pieceById,
          tacticalOptics: {
            ...catalog.pieceById.tacticalOptics,
            effects: [{ stat: 'movementSpeed', unit: 'percentage', values: { divine: 9 } }],
          },
        },
      },
      gear: { ...emptyGearBuild(), head: { piece: 'tacticalOptics', rank: 'divine' } },
    };
    const results = rowResults(withSpeed, statSources(withSpeed));
    const speed = results.get('movementSpeed');
    const aiming = results.get('movementSpeedAiming');
    expect(speed && 'line' in speed && speed.line.value).toBe(203);
    expect(aiming && 'line' in aiming && aiming.line.value).toBe(81);
  });
});

describe('rows', () => {
  it('maps stats to the hero screen rows they change', () => {
    expect(rowsOf(catalog, 'weaponDamage')).toEqual(['damage', 'damagePerShot']);
    expect(rowsOf(catalog, 'firingRange')).toEqual(['firingRange']);
    expect(rowsOf(catalog, 'armor')).toEqual(['armor', 'armorValue']);
    expect(rowsOf(catalog, 'healthRegen')).toEqual([]);
  });

  it('leaves unchanged rows out of the results', async () => {
    const ctx = await ctxFor('lynx', 'a4000000', '');
    const results = rowResults(ctx, statSources(ctx));
    expect(results.has('firingRange')).toBe(true);
    expect(results.has('magazineSize')).toBe(false);
    expect(rowResults({ ...ctx, build: emptyModBuild() }, new Map()).size).toBe(0);
  });
});
