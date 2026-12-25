// What the build does to the hero's base values, by the rules read from the game
// (see docs/spec.md#results). Fixed changes are added. Each percentage multiplies the value on its own,
// so two of them compound: +13% and +9% on Health is ×1.13 × 1.09, not ×1.22. A percentage on a
// modifier multiplies it: ×0.50 with +8% is ×0.54.
import type { Catalog } from '../data/catalog';
import type { Hero, HeroTier, RankId, StatId, Unit, Value, WeaponStatId } from '../data/types';
import { CATS } from './constants';
import { DECIMALS, fmtBase, fmtExact, fmtNum, fmtVal, roundTo } from './format';
import { forEachGearEffect, type GearBuild } from './gear';
import { modAt, type ModBuild } from './mods';

/**
 * Hero tiers that can be the base values, in the order they are offered. A file with both opens on
 * Divine, and the base bar switches to Immortal.
 */
export const BASE_TIERS: readonly RankId[] = ['divine', 'immortal'];

export const availableTiers = (hero: Hero): RankId[] => BASE_TIERS.filter((t) => hero.tiers?.[t]);

/** The base tier in use: the picked one when the hero has it, else the first available, else null. */
export function baseTierId(hero: Hero, pick: RankId | null): RankId | null {
  const a = availableTiers(hero);
  return pick && a.includes(pick) ? pick : (a[0] ?? null);
}

export const baseTier = (hero: Hero, pick: RankId | null): HeroTier | null => {
  const id = baseTierId(hero, pick);
  return id ? (hero.tiers?.[id] ?? null) : null;
};

export const noBase = (name: string): string => `No Immortal or Divine base values for ${name} yet.`;

/** Gear stats and the Hero Parameters rows they change. Armor % raises both Armor and Armor Value. */
export const HERO_ROWS: Partial<Record<StatId, [row: string, label?: string][]>> = {
  health: [['health', 'Health']],
  armor: [
    ['armor', 'Armor'],
    ['armorValue', 'Armor Value'],
  ],
  visionRange: [['visionRange']],
  movementSpeed: [['movementSpeed']],
  movementSpeedAiming: [['movementSpeedAiming']],
  movementLoudnessRadius: [['movementLoudnessRadius']],
  armorResistance: [['armorResistance']],
};

const SPEEDS = new Set(['movementSpeed', 'movementSpeedAiming']);

/** One change to a stat: a mod modification or a gear effect. */
export interface Source {
  unit: Unit;
  value: number;
  from: string;
}

export type Sources = Map<StatId, Source[]>;

/** Everything that determines the build's results. */
export interface BuildCtx {
  catalog: Catalog;
  hero: Hero;
  build: ModBuild;
  gear: GearBuild;
  /** The picked base tier; null for the default. */
  tierPick: RankId | null;
}

/** Every change the build makes, per stat, one entry per mod modification or gear effect. */
export function statSources(ctx: BuildCtx): Sources {
  const { catalog, hero, build, gear, tierPick } = ctx;
  const src: Sources = new Map();
  const add = (stat: StatId, unit: Unit, value: number, from: string) => {
    let list = src.get(stat);
    if (!list) src.set(stat, (list = []));
    list.push({ unit, value, from });
  };
  for (const cat of CATS) {
    const pos = build[cat];
    if (!pos) continue;
    const mod = modAt(hero, cat, pos);
    mod.modifications.forEach((m) => add(m.stat, m.unit, m.value, mod.name));
  }
  forEachGearEffect({ catalog, heroId: hero.id, gear, tier: baseTierId(hero, tierPick) }, (e, v, from) => {
    if (v !== undefined) add(e.stat, e.unit, v, from);
  });
  // A movement speed percentage also scales the speed when aiming (Twinkle: +9% takes 187 / 75 to 203 / 81).
  // Whether a fixed change does too isn't known.
  for (const x of src.get('movementSpeed') || []) {
    if (x.unit === 'percentage') add('movementSpeedAiming', x.unit, x.value, x.from);
  }
  return src;
}

/** Applies one stat's changes to one base value. Percentages first, each as its own factor, then fixed changes. */
export function applyChanges(base: number, stat: string, srcs: Source[]): { value: number; formula: string } {
  const d = DECIMALS[stat] || 0;
  let exact = base;
  let formula = fmtExact(base, stat);
  for (const s of srcs.filter((x) => x.unit === 'percentage')) {
    exact *= 1 + s.value / 100;
    formula += ` × ${fmtNum(1 + s.value / 100, 2)}`;
  }
  for (const s of srcs.filter((x) => x.unit === 'fixed')) {
    exact += s.value;
    formula += ` ${s.value < 0 ? '−' : '+'} ${fmtNum(Math.abs(s.value), d)}`;
  }
  // The game cuts the speeds off after the decimal point instead of rounding them (187 × 1.09 = 203.83 shows 203).
  const value = SPEEDS.has(stat) ? Math.floor(exact + 1e-9) : roundTo(exact, d);
  if (srcs.some((x) => x.unit === 'percentage')) {
    formula += ` = ${fmtNum(exact, d + 2)
      .replace(/0+$/, '')
      .replace(/\.$/, '')}`;
  }
  formula += ` → ${fmtBase(value, stat)}`;
  return { value, formula };
}

/**
 * The base rows a stat changes, by row key: a weapon stat its own row, Weapon Damage the Damage and
 * Damage per Shot rows, a gear stat its Hero Parameters rows (none for regen, pickup times and the like).
 */
export const rowsOf = (catalog: Catalog, stat: StatId): string[] =>
  stat === 'weaponDamage'
    ? ['damage', 'damagePerShot']
    : catalog.statById[stat as WeaponStatId]
      ? [stat]
      : (HERO_ROWS[stat] || []).map((r) => r[0]);

/** A weapon row's base value: undefined when the tier doesn't list the row, null when the game shows "-". */
export function weaponRow(tier: HeroTier, row: string): Value | undefined {
  const g = Object.values(tier.weapon).find((x) => row in x);
  return g ? g[row as WeaponStatId] : undefined;
}

export interface ResultLine {
  row: string;
  label: string | null;
  base: number | number[];
  value: number | number[];
  formula: string;
  /** Left out of the Changes table (per shot with one pellet). */
  hide?: boolean;
}

export type StatResult = { lines: ResultLine[]; from: string; why?: undefined } | { why: string };

/** The result of a stat's changes on the base rows it feeds, or why it can't be worked out. */
export function statResult(ctx: BuildCtx, stat: StatId, srcs: Source[]): StatResult {
  const { catalog, hero, tierPick } = ctx;
  const tier = baseTier(hero, tierPick);
  if (!tier) return { why: noBase(hero.name) };
  const from = srcs.map((s) => `${s.from}: ${fmtVal(s.value, s.unit)}`).join('\n');
  // Weapon Damage % raises the damage of one pellet; Damage per Shot is that rounded damage times the pellets
  // (Arnie: 262 +3% shows 270, and 2,700 per shot, not 2,698.6). With one pellet the table leaves out the per-shot line.
  if (stat === 'weaponDamage') {
    if (tier.hero.damage === undefined) return { why: 'The hero screen this data comes from shows no Damage.' };
    const dmg = applyChanges(tier.hero.damage, 'damage', srcs);
    const pellets = tier.hero.pellets ?? 1;
    const shot = dmg.value * pellets;
    return {
      from,
      lines: [
        { row: 'damage', label: 'Damage', base: tier.hero.damage, value: dmg.value, formula: dmg.formula },
        {
          row: 'damagePerShot',
          label: 'Per shot',
          base: weaponRow(tier, 'damagePerShot') as number,
          value: shot,
          hide: pellets === 1,
          formula: `${fmtNum(dmg.value, 0)} × ${pellets} pellet${pellets === 1 ? '' : 's'} = ${fmtNum(shot, 0)}`,
        },
      ],
    };
  }
  const isWeapon = !!catalog.statById[stat as WeaponStatId];
  if (isWeapon && weaponRow(tier, stat) === null) return { why: 'This weapon has no such value: the game shows —.' };
  const heroParams = tier.hero as unknown as Record<string, Value | undefined>;
  const rows: [string, string?][] = isWeapon
    ? weaponRow(tier, stat) === undefined
      ? []
      : [[stat]]
    : (HERO_ROWS[stat] || []).filter(([k]) => heroParams[k] !== undefined);
  if (!rows.length) return { why: "No base value: the hero screen doesn't show this stat." };
  const lines = rows.map(([k, label]): ResultLine => {
    const base = (isWeapon ? weaponRow(tier, stat) : heroParams[k]) as number | number[];
    // A stat with one value per mode (Lynx) is worked out per mode.
    const parts = (Array.isArray(base) ? base : [base]).map((b) => applyChanges(b, stat, srcs));
    const value = Array.isArray(base) ? parts.map((p) => p.value) : parts[0].value;
    return {
      row: k,
      label: rows.length > 1 ? (label ?? null) : null,
      base,
      value,
      formula: parts.map((p) => p.formula).join('\n'),
    };
  });
  return { lines, from };
}

export type RowResult = { line: ResultLine; from: string; stat: StatId } | { why: string; stat: StatId };

/**
 * The result per row key for the whole build: a worked-out line, or why a changed row can't be worked out.
 * Rows the build doesn't change are left out.
 */
export function rowResults(ctx: BuildCtx, sources: Sources): Map<string, RowResult> {
  const out = new Map<string, RowResult>();
  for (const [stat, srcs] of sources) {
    const r = statResult(ctx, stat, srcs);
    for (const row of rowsOf(ctx.catalog, stat)) {
      // No two stats change one row today; if they ever do, their order isn't known.
      if (out.has(row)) {
        out.set(row, {
          why: "Changed by two different stats: the order the game applies them in isn't known yet.",
          stat,
        });
        continue;
      }
      const line = r.why === undefined ? r.lines.find((l) => l.row === row) : undefined;
      if (line && r.why === undefined) out.set(row, { line, from: r.from, stat });
      else if (r.why !== undefined) out.set(row, { why: r.why, stat });
    }
  }
  return out;
}
