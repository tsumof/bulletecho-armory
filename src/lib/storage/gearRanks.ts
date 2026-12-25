// The rank last clicked for each gear piece, for every hero, in localStorage under
// armory.gearRanks: {"v": 1, "ranks": {"<piece>": "<rank>"}}. Only clicks are remembered, not ranks read
// from a link. An entry of another version is ignored.
import { signal } from '@preact/signals';
import type { RankId } from '../data/types';
import { rankIndex } from '../domain/constants';
import { readJSON, writeJSON } from './local';

export const RANKS_KEY = 'armory.gearRanks';
export const RANKS_VERSION = 1;

export class GearRankMemory {
  /** Bumped on every change, and read by get, as local storage isn't reactive. */
  readonly #version = signal(0);
  #ranks: Record<string, RankId> | null = null;

  /** @param isPiece tells known piece ids apart, so entries for removed pieces are dropped. */
  constructor(private readonly isPiece: (id: string) => boolean) {}

  /** The remembered ranks, read from storage on first use. */
  all(): Record<string, RankId> {
    if (this.#ranks) return this.#ranks;
    const ranks: Record<string, RankId> = {};
    const e = readJSON(RANKS_KEY) as { v?: unknown; ranks?: Record<string, RankId> } | null;
    if (e && e.v === RANKS_VERSION && e.ranks && typeof e.ranks === 'object') {
      for (const [id, r] of Object.entries(e.ranks)) if (this.isPiece(id) && rankIndex(r) >= 0) ranks[id] = r;
    }
    return (this.#ranks = ranks);
  }

  get(id: string): RankId | undefined {
    void this.#version.value;
    return this.all()[id];
  }

  remember(id: string, rank: RankId): void {
    this.all()[id] = rank;
    this.#version.value++;
    try {
      writeJSON(RANKS_KEY, { v: RANKS_VERSION, ranks: this.#ranks });
    } catch {
      /* kept for this visit only */
    }
  }
}
