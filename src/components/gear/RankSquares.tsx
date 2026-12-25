import { useRef } from 'preact/hooks';
import type { Catalog } from '../../lib/data/catalog';
import type { Piece, RankId } from '../../lib/data/types';
import { RANKS, type Rank } from '../../lib/domain/constants';
import { isRankUnknown, pieceSummary } from '../../lib/domain/gear';
import { cx } from '../../lib/utils/cx';

interface Props {
  catalog: Catalog;
  piece: Piece;
  /** The rank picked for the selected piece. */
  chosen: RankId | null;
  /** The rank the piece is worn at. */
  equipped: RankId | null;
  onPick: (rank: RankId, keyboard: boolean) => void;
}

/** The square a key moves to from square i, or null for a key that doesn't move. */
function moveTo(key: string, i: number): number | null {
  const last = RANKS.length - 1;
  switch (key) {
    case 'ArrowLeft':
    case 'ArrowUp':
      return Math.max(0, i - 1);
    case 'ArrowRight':
    case 'ArrowDown':
      return Math.min(last, i + 1);
    case 'Home':
      return 0;
    case 'End':
      return last;
    default:
      return null;
  }
}

/**
 * A piece's 11 rank squares, Common to Divine. Ranks without a known value for any of its effects are striped.
 * With the keyboard, the squares are one tab stop and the arrow keys move between ranks.
 */
export function RankSquares({ catalog, piece, chosen, equipped, onPick }: Props) {
  const group = useRef<HTMLDivElement>(null);
  const tabStop = chosen || equipped || RANKS[0].id;

  const label = (r: Rank) => {
    const values = isRankUnknown(piece, r.id) ? 'values not known at this rank' : pieceSummary(catalog, piece, r.id);
    return `${r.name}${equipped === r.id ? ' (equipped)' : ''}: ${values}`;
  };

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const j = moveTo(e.key, i);
    if (j === null) return;
    e.preventDefault();
    group.current?.querySelectorAll<HTMLButtonElement>('.rsq')[j].focus();
    onPick(RANKS[j].id, true);
  };

  return (
    <div class="rsqs" role="radiogroup" aria-label={`${piece.name} rank`} ref={group}>
      {RANKS.map((r, i) => (
        <button
          key={r.id}
          class={cx('rsq', `r-${r.id}`, isRankUnknown(piece, r.id) && 'is-unk', equipped === r.id && 'is-eq')}
          role="radio"
          aria-checked={chosen === r.id}
          tabindex={r.id === tabStop ? 0 : -1}
          aria-label={label(r)}
          title={label(r)}
          onClick={() => onPick(r.id, false)}
          onKeyDown={(e) => onKeyDown(e, i)}
        />
      ))}
    </div>
  );
}
