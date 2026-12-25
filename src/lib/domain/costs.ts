// The gear upgrade cost table on the Hero Collection: copies and Nuts per rank step, per gear type.
// Picking the rank a piece is at splits the totals into what was spent to reach it and what is still needed.
import type { GearType, RankId, UpgradeStep } from '../data/types';
import { KINDS, RANKS, rankIndex } from './constants';

/** Columns in table order. Squad gear costs the same as personal gear, so it has no column. */
export const COST_TYPES: readonly GearType[] = ['personal', 'class', 'common', 'squad'];

export type CostKey = 'copies' | 'nuts';

export interface CostTable {
  types: GearType[];
  /** Gear kinds other than squad whose costs aren't known yet, by name. */
  missing: string[];
  steps: { from: RankId; to: RankId; cells: Record<string, UpgradeStep> }[];
}

export function costTable(costs: Partial<Record<GearType, UpgradeStep[]>> | undefined): CostTable | null {
  if (!costs) return null;
  const types = COST_TYPES.filter((t) => costs[t]);
  if (!types.length) return null;
  const missing = (Object.keys(KINDS) as GearType[]).filter((t) => t !== 'squad' && !costs[t]).map((t) => KINDS[t]);
  const steps = costs[types[0]]!.map((step, i) => ({
    from: step.from,
    to: RANKS[rankIndex(step.from) + 1].id,
    cells: Object.fromEntries(types.map((t) => [t, costs[t]![i]])),
  }));
  return { types, missing, steps };
}

/** Sum of copies or Nuts for one gear type over steps [from, to). */
export const sumSteps = (
  costs: Partial<Record<GearType, UpgradeStep[]>>,
  type: GearType,
  key: CostKey,
  from: number,
  to: number,
): number => costs[type]!.slice(from, to).reduce((n, x) => n + x[key], 0);
