import type { Unit } from '../data/types';

/** Decimals the game shows per row; every other row is a whole number. */
export const DECIMALS: Record<string, number> = {
  healthDamageModifier: 2,
  armorDronesDamageModifier: 2,
  fireRate: 1,
  reloadTime: 1,
  coolingTime: 1,
  aimingTime: 1,
  spreadFactor: 1,
};
/** Rows that are multipliers (X1.00). */
export const MODIFIERS = new Set(['healthDamageModifier', 'armorDronesDamageModifier']);

export const fmtInt = (n: number): string => n.toLocaleString('en-US');

/** A change with its sign: +18, −7%. Uses the minus sign, not a hyphen. */
export const fmtVal = (v: number, unit: Unit | undefined): string =>
  (v > 0 ? '+' : v < 0 ? '−' : '') + fmtInt(Math.abs(v)) + (unit === 'percentage' ? '%' : '');

export const plural = (n: number, word: string): string => `${n} ${word}${n === 1 ? '' : 's'}`;

export const roundTo = (v: number, d: number): number => Math.round(v * 10 ** d) / 10 ** d;

export const fmtNum = (v: number, d: number): string =>
  v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

/**
 * A row's value rounded as the game shows it. The game rounds 32-bit numbers, where 0.45 is just under 0.45
 * and shows as 0.4.
 */
export const shownValue = (v: number, row: string): number => roundTo(Math.fround(v), DECIMALS[row] || 0);

/** A base value of a row: ×0.50 for modifiers, else the number with the row's decimals. */
export const fmtBase = (v: number, stat: string): string =>
  (MODIFIERS.has(stat) ? '×' : '') + fmtNum(shownValue(v, stat), DECIMALS[stat] || 0);

/** A base value in a calculation, with up to two decimals more than the row shows: 0.24 where the row shows 0.2. */
export const fmtExact = (v: number, stat: string): string => {
  const d = DECIMALS[stat] || 0;
  return (
    (MODIFIERS.has(stat) ? '×' : '') +
    v.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d + 2 })
  );
};

/** A row value that can hold one value per mode: 187 / 75. */
export const fmtRow = (v: number | number[], row: string): string =>
  Array.isArray(v) ? v.map((x) => fmtBase(x, row)).join(' / ') : fmtBase(v, row);

/** Two-letter initials of a piece name: "Tactical Optics" is TO, "Arnie's Prototype" is AP. */
export const initials = (name: string): string =>
  name
    .replace(/'s\b/g, '')
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
