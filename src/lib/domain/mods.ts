import type { CategoryId, Hero, Mod, Modification, RosterHero, TierId, Unit, WeaponStatId } from '../data/types';
import { CATS, LINES, LINE_NAMES, TIERS, type Position } from './constants';

/** The equipped mod per category, or null when the category is empty. */
export type ModBuild = Record<CategoryId, Position | null>;

export const emptyModBuild = (): ModBuild => ({ muzzles: null, sights: null, springs: null, grips: null });

/** Whether any category has a mod. */
export const hasMods = (build: ModBuild): boolean => CATS.some((c) => build[c]);

/** Only heroes with complete data open in the builder; partial data counts as incomplete. */
export const isComplete = (h: RosterHero): boolean => h.mods === 'complete';

export function modAt(hero: Hero, cat: CategoryId, pos: Position): Mod {
  const c = hero.weaponTuning[cat];
  return pos[0] === 'm' ? c.mythic[+pos[1] - 1] : c.lines[LINES.indexOf(pos[0] as 'a')][+pos[1] - 1];
}

export const tierOf = (pos: Position): TierId => (pos[0] === 'm' ? 'Mythic' : TIERS[+pos[1] - 1]);

export const lineLabel = (pos: Position): string =>
  pos[0] === 'm' ? `${pos[1] === '1' ? 'Left' : 'Right'} Mythic` : `${LINE_NAMES[LINES.indexOf(pos[0] as 'a')]} line`;

/** Every mod that must be unlocked to reach pos, pos included. A Mythic mod needs all three lines. */
export function pathTo(pos: Position): Position[] {
  if (pos[0] === 'm') return [...LINES.flatMap((l) => TIERS.map((_, i) => `${l}${i + 1}` as Position)), pos];
  return Array.from({ length: +pos[1] }, (_, i) => `${pos[0]}${i + 1}` as Position);
}

export const coilsOf = (positions: Position[], coilsByTier: Record<TierId, number>): number =>
  positions.reduce((sum, p) => sum + coilsByTier[tierOf(p)], 0);

export interface UnlockPath {
  mods: number;
  coils: number;
  perCategory: Record<CategoryId, { mods: number; coils: number }>;
}

/** Mods to unlock and Coils to spend, from nothing, to reach every equipped mod. */
export function unlockPath(build: ModBuild, coilsByTier: Record<TierId, number>): UnlockPath {
  const perCategory = {} as UnlockPath['perCategory'];
  let mods = 0;
  let coils = 0;
  for (const cat of CATS) {
    const pos = build[cat];
    const p = pos ? pathTo(pos) : [];
    perCategory[cat] = { mods: p.length, coils: coilsOf(p, coilsByTier) };
    mods += p.length;
    coils += perCategory[cat].coils;
  }
  return { mods, coils, perCategory };
}

/** The total change per stat over the equipped mods. Effects on the same stat add up. */
export function sumEffects(hero: Hero, build: ModBuild): Map<WeaponStatId, number> {
  const totals = new Map<WeaponStatId, number>();
  for (const cat of CATS) {
    const pos = build[cat];
    if (!pos) continue;
    for (const m of modAt(hero, cat, pos).modifications) totals.set(m.stat, (totals.get(m.stat) || 0) + m.value);
  }
  return totals;
}

const allMods = (hero: Hero): Mod[] =>
  CATS.flatMap((cat) => [...hero.weaponTuning[cat].lines.flat(), ...hero.weaponTuning[cat].mythic]);

/**
 * The unit each stat's mods use for this hero. It is normally the config unit, but a hero may differ:
 * Mirage's spread penalties are fixed values, not percentages. Within one hero a stat keeps one unit.
 */
export function modUnits(hero: Hero): Partial<Record<WeaponStatId, Unit>> {
  const units: Partial<Record<WeaponStatId, Unit>> = {};
  for (const m of allMods(hero)) m.modifications.forEach((x) => (units[x.stat] = units[x.stat] || x.unit));
  return units;
}

export type Direction = 'up' | 'down' | null;

/** Per stat: 'up' when a higher value helps this hero, 'down' when a lower one does, null when the data disagrees. */
export function statDirections(hero: Hero): Partial<Record<WeaponStatId, Direction>> {
  const dirs: Partial<Record<WeaponStatId, Direction>> = {};
  for (const mod of allMods(hero)) {
    for (const m of mod.modifications) {
      if (!m.value) continue;
      const d = m.value > 0 === (m.impact === 'positive') ? 'up' : 'down';
      dirs[m.stat] = dirs[m.stat] === undefined || dirs[m.stat] === d ? d : null;
    }
  }
  return dirs;
}

/** Colour class of a summed value by whether it helps this hero; stats the mods don't touch get none. */
export function dirClass(dirs: Partial<Record<string, Direction>>, stat: string, v: number): string {
  if (v === 0) return 'zero';
  const d = dirs[stat];
  if (!d) return '';
  return v > 0 === (d === 'up') ? 'good' : 'bad';
}

export const impactClass = (m: Modification): string => (m.impact === 'positive' ? 'good' : 'bad');
