import type { Catalog } from '../data/catalog';
import type { ClassId, Effect, GearSet, Piece, RankId, SlotId, StatId, Unit } from '../data/types';
import { KIND_ORDER, RANKS, SLOTS, rankIndex, rankName } from './constants';
import { fmtVal } from './format';

/** A worn piece and its rank. */
export interface Equipped {
  piece: string;
  rank: RankId;
}

/** The worn piece per slot, or null when the slot is empty. */
export type GearBuild = Record<SlotId, Equipped | null>;

export const emptyGearBuild = (): GearBuild => Object.fromEntries(SLOTS.map((s) => [s.id, null])) as GearBuild;

/** Whether any slot is filled. */
export const hasGear = (gear: GearBuild): boolean => SLOTS.some((s) => gear[s.id]);

/** A piece without wearers fits anyone; otherwise its class or hero list must name this hero. */
export const canWear = (piece: Piece, heroId: string, cls: ClassId): boolean =>
  !piece.wearers || (piece.wearers.classes || []).includes(cls) || (piece.wearers.heroes || []).includes(heroId);

/** Pieces this hero can wear in a slot: Personal, then Weaponry, Common and Squad, each A to Z. */
export const piecesFor = (catalog: Catalog, slot: SlotId, heroId: string, cls: ClassId): Piece[] =>
  catalog.gears.pieces
    .filter((p) => p.slot === slot && canWear(p, heroId, cls))
    .sort((a, b) => KIND_ORDER.indexOf(a.type) - KIND_ORDER.indexOf(b.type) || a.name.localeCompare(b.name));

export const appliesTo = (effect: Effect, heroId: string): boolean => !effect.heroes || effect.heroes.includes(heroId);

/** An effect's value at a gear rank. Set bonuses have one value for every rank. */
export const valueAt = (e: Effect, rank: RankId | null): number | undefined =>
  e.value !== undefined ? e.value : rank ? e.values?.[rank] : undefined;

/** A piece's code in share links: common pieces carry their own, set pieces use their set's. */
export const pieceSlug = (catalog: Catalog, p: Piece): string =>
  p.slugId || (p.set ? catalog.setById[p.set]?.slugId : undefined) || '';

export interface SetProgress {
  set: GearSet;
  count: number;
  /** The lowest rank among the set's equipped pieces: bonuses are read at it. */
  rank: RankId;
  size: number;
}

/** Sets with at least one equipped piece. */
export function setProgress(catalog: Catalog, gear: GearBuild): SetProgress[] {
  const sets = new Map<string, SetProgress>();
  for (const s of SLOTS) {
    const eq = gear[s.id];
    const piece = eq && catalog.pieceById[eq.piece];
    if (!eq || !piece || !piece.set) continue;
    const set = catalog.setById[piece.set];
    if (!set) continue;
    const p = sets.get(piece.set) || { set, count: 0, rank: eq.rank, size: set.type === 'squad' ? 3 : 6 };
    p.count++;
    if (rankIndex(eq.rank) < rankIndex(p.rank)) p.rank = eq.rank;
    sets.set(piece.set, p);
  }
  return [...sets.values()];
}

/** Sets with at least one bonus reached, with those bonuses. */
export function reachedSets(catalog: Catalog, gear: GearBuild) {
  return setProgress(catalog, gear)
    .map((p) => ({ ...p, reached: p.set.bonuses.filter((b) => p.count >= b.pieces) }))
    .filter((p) => p.reached.length > 0);
}

export interface GearCtx {
  catalog: Catalog;
  heroId: string;
  gear: GearBuild;
  /** The hero's base tier: gear works at most at it. null means no cap. */
  tier: RankId | null;
}

/**
 * Calls fn(effect, value at its rank or undefined, source name) for every stat effect of the equipped
 * gear and of the set bonuses reached that applies to this hero. Gear works at most at the hero's tier:
 * Divine gear on an Immortal hero gives its Immortal values.
 */
export function forEachGearEffect(
  ctx: GearCtx,
  fn: (e: Effect, value: number | undefined, from: string) => void,
): void {
  const { catalog, heroId, gear, tier } = ctx;
  const capped = (rank: RankId): RankId => (tier && rankIndex(rank) > rankIndex(tier) ? tier : rank);
  const label = (name: string, rank: RankId) =>
    capped(rank) === rank
      ? `${name} (${rankName(rank)})`
      : `${name} (${rankName(rank)}, works as ${rankName(capped(rank))})`;
  const visit = (e: Effect, rank: RankId, from: string) => {
    if (e.stat !== 'ability' && appliesTo(e, heroId)) fn(e, valueAt(e, capped(rank)), from);
  };
  for (const s of SLOTS) {
    const eq = gear[s.id];
    if (!eq) continue;
    const piece = catalog.pieceById[eq.piece];
    piece.effects.forEach((e) => visit(e, eq.rank, label(piece.name, eq.rank)));
  }
  for (const p of setProgress(catalog, gear)) {
    for (const b of p.set.bonuses) {
      if (p.count >= b.pieces)
        b.effects.forEach((e) => visit(e, p.rank, `${label(p.set.name, p.rank)}, ${b.pieces} pieces`));
    }
  }
}

/**
 * Totals per stat and unit over the equipped gear and the set bonuses reached: a stat can be fixed on
 * one piece and a percentage on another (armor penetration). Effects without a value are counted as unknown.
 */
export function sumGear(ctx: GearCtx): { totals: Map<StatId, Map<Unit, number>>; unknown: number } {
  const totals = new Map<StatId, Map<Unit, number>>();
  let unknown = 0;
  forEachGearEffect(ctx, (e, v) => {
    if (v === undefined) {
      unknown++;
      return;
    }
    let byUnit = totals.get(e.stat);
    if (!byUnit) totals.set(e.stat, (byUnit = new Map()));
    byUnit.set(e.unit, (byUnit.get(e.unit) || 0) + v);
  });
  return { totals, unknown };
}

/** Groups stat ids under the 6 bar headings, then gear-only stats under "Hero and other". */
export function groupStats(catalog: Catalog, ids: Set<string>) {
  const groups: { name: string; stats: Catalog['allStats'] }[] = [];
  for (const s of catalog.allStats) {
    if (!ids.has(s.id)) continue;
    let g = groups.find((x) => x.name === s.group);
    if (!g) groups.push((g = { name: s.group, stats: [] }));
    g.stats.push(s);
  }
  return groups;
}

export const heroNames = (catalog: Catalog, ids: string[]): string =>
  ids.map((id) => catalog.heroById.get(id)?.name ?? id).join(', ');

/** Short stat name for gear rows: without its Weapon or Hero prefix. */
export const gearShort = (catalog: Catalog, stat: StatId): string =>
  (catalog.gearStatById[stat]?.name ?? stat).replace(/^(Weapon|Hero) /, '');

export type EffectValue =
  | { kind: 'ability' }
  | { kind: 'unknown' }
  | { kind: 'pick' }
  | { kind: 'unknownAtRank' }
  | { kind: 'value'; text: string };

export interface EffectRow {
  name: string;
  /** Notes in brackets after the name: "Lynx only", "you and allies within 400". */
  note: string;
  value: EffectValue;
  /** The effect doesn't apply to this hero. */
  off: boolean;
}

/** One effect of a piece or set bonus at a rank, for the effect lists. */
export function effectRow(catalog: Catalog, heroId: string, e: Effect, rank: RankId | null, short: boolean): EffectRow {
  const name =
    e.stat === 'ability'
      ? (e.text ?? '')
      : short
        ? gearShort(catalog, e.stat)
        : (catalog.gearStatById[e.stat]?.name ?? e.stat);
  const notes: string[] = [];
  if (e.heroes) notes.push(`${heroNames(catalog, e.heroes)} only`);
  if (e.range && e.stat !== 'ability') notes.push(`you and allies within ${e.range}`); // ability text states its range
  let value: EffectValue;
  if (e.stat === 'ability') value = { kind: 'ability' };
  else if (e.value === undefined && !Object.keys(e.values ?? {}).length) value = { kind: 'unknown' };
  else if (e.value === undefined && !rank) value = { kind: 'pick' };
  else {
    const v = valueAt(e, rank);
    value = v === undefined ? { kind: 'unknownAtRank' } : { kind: 'value', text: fmtVal(v, e.unit) };
  }
  return { name, note: notes.join('; '), value, off: !appliesTo(e, heroId) };
}

/** Short effect text for a piece row: values at the rank, or the Common-to-Divine range without one. */
export function pieceSummary(catalog: Catalog, piece: Piece, rank: RankId | null): string {
  return piece.effects
    .map((e) => {
      if (e.stat === 'ability') return e.text ?? '';
      const values = e.values ?? {};
      const name = gearShort(catalog, e.stat) + (e.heroes ? ` (${heroNames(catalog, e.heroes)} only)` : '');
      const known = RANKS.filter((r) => values[r.id] !== undefined);
      if (!known.length) return `${name}: not known yet`;
      if (rank && values[rank] !== undefined) return `${name} ${fmtVal(values[rank], e.unit)}`;
      if (known.length === 1) return `${name} ${fmtVal(values[known[0].id]!, e.unit)} at ${known[0].name}`;
      const lo = values[known[0].id]!;
      const hi = values[known[known.length - 1].id]!;
      return `${name} ${fmtVal(lo, e.unit)} to ${fmtVal(hi, e.unit)}`;
    })
    .join(' · ');
}

/** Ranks where none of the piece's valued effects is known: their squares are striped. */
export function isRankUnknown(piece: Piece, rank: RankId): boolean {
  const valued = piece.effects.filter((e) => e.stat !== 'ability');
  return valued.length > 0 && valued.every((e) => e.values?.[rank] === undefined);
}
