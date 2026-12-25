import type { Catalog } from '../../lib/data/catalog';
import type { Piece, RankId } from '../../lib/data/types';
import { KINDS } from '../../lib/domain/constants';
import { pieceSummary } from '../../lib/domain/gear';
import { cx } from '../../lib/utils/cx';
import { CheckMark } from '../common/CheckMark';
import { GearImage } from './GearImage';
import { RankSquares } from './RankSquares';

interface Props {
  catalog: Catalog;
  piece: Piece;
  /** The rank picked for the piece while it is selected; null when it isn't. */
  chosen: RankId | null;
  /** The rank the piece is worn at. */
  equipped: RankId | null;
  onSelect: () => void;
  onPickRank: (rank: RankId, keyboard: boolean) => void;
}

/** A piece in the gear picker: its image, name, kind or check mark, effects and rank squares. */
export const PieceRow = ({ catalog, piece, chosen, equipped, onSelect, onPickRank }: Props) => (
  <li class="prow-li">
    <button class={cx('prow', chosen && 'is-sel')} aria-pressed={!!chosen} onClick={onSelect}>
      <span class="prow-head">
        <GearImage catalog={catalog} pieceId={piece.id} />
        <span class="prow-name">{piece.name}</span>
        {equipped ? (
          <span class="eqmark" role="img" aria-label="Equipped" title="Equipped">
            <svg viewBox="-10 -10 20 20" aria-hidden="true">
              <CheckMark />
            </svg>
          </span>
        ) : (
          <span class="tag kind">{KINDS[piece.type]}</span>
        )}
      </span>
      <span class="prow-fx">{pieceSummary(catalog, piece, chosen ?? equipped)}</span>
    </button>
    <RankSquares catalog={catalog} piece={piece} chosen={chosen} equipped={equipped} onPick={onPickRank} />
  </li>
);
