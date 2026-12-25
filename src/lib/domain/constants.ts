import type { CategoryId, GearType, RankId, SlotId } from '../data/types';

/** The 4 mod categories, in the game's order. Share links store them in this order. */
export const CATS: readonly CategoryId[] = ['muzzles', 'sights', 'springs', 'grips'];
/** The left, middle and right line of a category. */
export const LINES = ['a', 'b', 'c'] as const;
export const LINE_NAMES = ['Left', 'Middle', 'Right'] as const;
export const TIERS = ['I', 'II', 'III', 'IV'] as const;

/** A mod position inside its category: a line and tier (`b4`) or a Mythic mod (`m1`, `m2`). */
export type Position = `${'a' | 'b' | 'c'}${1 | 2 | 3 | 4}` | 'm1' | 'm2';
export const POS_RE = /^([abc][1-4]|m[12])$/;
export const isPosition = (s: string): s is Position => POS_RE.test(s);

export interface Slot {
  id: SlotId;
  name: string;
  squad: boolean;
}

/** The 9 gear slots in the game's order: 6 private, then 3 squad. Share links store them in this order. */
export const SLOTS: readonly Slot[] = (
  [
    ['head', 'Head'],
    ['body', 'Body'],
    ['arm', 'Arm'],
    ['leg', 'Leg'],
    ['rings', 'Rings'],
    ['gadgets', 'Gadgets'],
    ['injector', 'Injector'],
    ['generator', 'Generator'],
    ['exploder', 'Exploder'],
  ] as const
).map(([id, name], i) => ({ id, name, squad: i >= 6 }));
export const PRIVATE_SLOTS = SLOTS.filter((s) => !s.squad);
export const SQUAD_SLOTS = SLOTS.filter((s) => s.squad);

export interface Rank {
  id: RankId;
  name: string;
  /** One hex digit in share links: 1 (Common) to b (Divine). */
  hex: string;
}

export const RANKS: readonly Rank[] = (
  [
    'common',
    'rare',
    'epic',
    'legendary',
    'mythic',
    'supreme',
    'ultimate',
    'celestial',
    'stellar',
    'immortal',
    'divine',
  ] as const
).map((id, i) => ({ id, name: id[0].toUpperCase() + id.slice(1), hex: (i + 1).toString(16) }));

export const rankIndex = (id: RankId): number => RANKS.findIndex((r) => r.id === id);
export const rankName = (id: RankId): string => RANKS[rankIndex(id)].name;

/** Gear kinds as the game names them. */
export const KINDS: Record<GearType, string> = {
  common: 'Common',
  class: 'Weaponry',
  personal: 'Personal',
  squad: 'Squad',
};

/** Gear pieces are listed Personal, Weaponry, Common, then Squad. */
export const KIND_ORDER: readonly GearType[] = ['personal', 'class', 'common', 'squad'];
