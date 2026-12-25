import type { RankId } from '../../lib/data/types';
import { rankName } from '../../lib/domain/constants';

export const RankTag = ({ rank }: { rank: RankId }) => <span class={`rk r-${rank}`}>{rankName(rank)}</span>;
