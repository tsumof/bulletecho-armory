// The combined panel's Hero screen view: the hero's base values with the build applied, laid out like the
// game's hero screen (weapon panel on the left, overview and Hero Parameters on the right).
import type { Unit } from '../data/types';
import { DECIMALS, MODIFIERS, shownValue } from './format';
import type { Direction } from './mods';
import type { ResultLine, RowResult } from './results';

export const SCREEN_OVERVIEW = [
  ['health', 'Health'],
  ['damage', 'Damage'],
  ['armor', 'Armor'],
] as const;

export const SCREEN_PARAMS = [
  ['visionRange', 'Hero Vision Range'],
  ['movementLoudnessRadius', 'Hero Max Movement Loudness Radius'],
  ['movementSpeed', 'Hero Max Movement Speed'],
  ['movementSpeedAiming', 'Hero Max Movement Speed When Aiming'],
  ['piercingResistance', 'Hero Piercing Resistance'],
  ['armorValue', 'Armor Value'],
  ['armorResistance', 'Armor Resistance'],
] as const;

const SCREEN_SECONDS = new Set(['fireRate', 'reloadTime', 'coolingTime', 'aimingTime']);
const SCREEN_DEGREES = new Set(['fireSpread', 'fireSpreadMoving', 'aimedFireSpread']);

/** A value as the game prints it: X1.00, 7.0 S, 25°, +15° for the spread while moving, - when the weapon has none. */
export function gameFmt(v: number | number[] | null | undefined, row: string): string {
  if (v === null || v === undefined) return '-';
  if (Array.isArray(v)) return v.map((x) => gameFmt(x, row)).join(' / ');
  const n = shownValue(v, row).toFixed(DECIMALS[row] || 0);
  if (MODIFIERS.has(row)) return `X${n}`;
  if (SCREEN_SECONDS.has(row)) return `${n} S`;
  if (SCREEN_DEGREES.has(row)) return `${row === 'fireSpreadMoving' && v > 0 ? '+' : ''}${n}°`;
  return n;
}

/** Colour of a changed row: by the hero's mod directions for weapon stats; gear-only stats always change for the better. */
export function screenClass(r: { line: ResultLine; stat: string }, dirs: Partial<Record<string, Direction>>): string {
  const { base, value } = r.line;
  // The result is rounded, so compare it with the base as shown.
  const b = shownValue(Array.isArray(base) ? base[0] : base, r.line.row);
  const v = Array.isArray(value) ? value[0] : value;
  if (b === v) return 'zero';
  const dir = dirs[r.stat];
  return dir ? (v > b === (dir === 'up') ? 'good' : 'bad') : 'good';
}

export type ScreenCell =
  | { kind: 'plain'; text: string }
  | { kind: 'unknown'; text: string; title: string }
  | { kind: 'changed'; was: string; text: string; cls: string; title: string };

/**
 * One value cell: the base value alone when unchanged; the base, small, then the result when changed;
 * the base with a ? when the change can't be worked out. The calculation is the tooltip.
 */
export function screenCell(
  row: string,
  base: number | number[] | null | undefined,
  results: Map<string, RowResult>,
  dirs: Partial<Record<string, Direction>>,
): ScreenCell {
  const r = results.get(row);
  if (!r) return { kind: 'plain', text: gameFmt(base, row) };
  if ('why' in r) return { kind: 'unknown', text: gameFmt(base, row), title: r.why };
  return {
    kind: 'changed',
    was: gameFmt(base, row),
    text: gameFmt(r.line.value, row),
    cls: screenClass(r, dirs),
    title: `${r.line.formula}\n\n${r.from}`,
  };
}

/** Totals per unit of a stat's changes, for stats the hero screen has no row for. */
export function unitTotals(srcs: { unit: Unit; value: number }[]): [Unit, number][] {
  const byUnit = new Map<Unit, number>();
  srcs.forEach((x) => byUnit.set(x.unit, (byUnit.get(x.unit) || 0) + x.value));
  return [...byUnit];
}
