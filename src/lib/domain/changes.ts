// The combined panel's Changes table: what the mods and the gear add to each stat, and both added up.
import type { AnyStat, Catalog } from '../data/catalog';
import type { StatId, Unit, WeaponStatId } from '../data/types';
import { groupStats } from './gear';
import { dirClass, type Direction } from './mods';

export type ModTotals = Map<WeaponStatId, number>;
export type GearTotals = Map<StatId, Map<Unit, number>>;

/** A summed change with its colour class. */
export interface Change {
  value: number;
  unit: Unit | undefined;
  cls: string;
}

export interface ChangeRow {
  stat: AnyStat;
  mod?: Change;
  /** The gear's total per unit. */
  gear: [Unit, number][];
  /** The changes added up; missing when their units differ. */
  total?: Change;
}

/** What this hero's mods say about the stats: which direction helps, and their unit. */
export interface ModStats {
  dirs: Partial<Record<WeaponStatId, Direction>>;
  units: Partial<Record<WeaponStatId, Unit>>;
}

/** A percentage is only added to a percentage and a fixed change to a fixed change. */
function changeRow({ dirs, units }: ModStats, stat: AnyStat, mods: ModTotals, gearTotals: GearTotals): ChangeRow {
  const id = stat.id as WeaponStatId;
  const modValue = mods.get(id);
  const gear = [...(gearTotals.get(id) ?? [])];
  const mod =
    modValue === undefined
      ? undefined
      : { value: modValue, unit: units[id] || stat.unit, cls: dirClass(dirs, id, modValue) };
  const used = new Set([...(mod ? [mod.unit] : []), ...gear.map(([unit]) => unit)]);
  if (used.size > 1) return { stat, mod, gear };
  const value = (modValue ?? 0) + (gear[0]?.[1] ?? 0);
  const cls = dirs[id] ? dirClass(dirs, id, value) : gear.length ? 'good' : '';
  return { stat, mod, gear, total: { value, unit: [...used][0], cls } };
}

/** The table's rows, one per changed stat, grouped under the bar headings. */
export const changeGroups = (
  catalog: Catalog,
  modStats: ModStats,
  mods: ModTotals,
  gear: GearTotals,
): { name: string; rows: ChangeRow[] }[] =>
  groupStats(catalog, new Set([...mods.keys(), ...gear.keys()])).map((g) => ({
    name: g.name,
    rows: g.stats.map((s) => changeRow(modStats, s, mods, gear)),
  }));
