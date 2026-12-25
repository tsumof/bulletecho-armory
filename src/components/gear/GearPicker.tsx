import type { Hero } from '../../lib/data/types';
import { SLOTS } from '../../lib/domain/constants';
import type { Armory } from '../../lib/state/armory';
import { PickerHeader } from '../common/PickerHeader';
import { RankTag } from '../common/RankTag';
import { PieceDetails } from './PieceDetails';
import { PieceRow } from './PieceRow';

/** The gear slot open in the picker: the pieces this hero can wear in it, then the selected piece. */
export function GearPicker({ armory, hero }: { armory: Armory; hero: Hero }) {
  const { catalog } = armory;
  const slot = SLOTS.find((s) => s.id === armory.gearSlot.value)!;
  const worn = armory.gear.value[slot.id];
  const pieces = armory.piecesFor(slot.id);
  return (
    <>
      <PickerHeader title={slot.name}>
        {worn && (
          <span class="ph-gear">
            <span>{catalog.pieceById[worn.piece].name}</span>
            <RankTag rank={worn.rank} />
          </span>
        )}
      </PickerHeader>
      {pieces.length > 0 ? (
        <>
          <ul class="plist" aria-label={`${slot.name} pieces`}>
            {pieces.map((p) => (
              <PieceRow
                key={p.id}
                catalog={catalog}
                piece={p}
                chosen={p.id === armory.gearSel.value ? armory.shownRank.value : null}
                equipped={worn?.piece === p.id ? worn.rank : null}
                onSelect={() => armory.selectPiece(p.id)}
                onPickRank={(rank, keyboard) => armory.pickPieceRank(p.id, rank, keyboard)}
              />
            ))}
          </ul>
          <div class="pb pb-tight">
            {!slot.squad && (
              <p class="hint">
                Most weaponry and personal set pieces aren't in the data yet, so this list is still incomplete.
              </p>
            )}
          </div>
        </>
      ) : (
        <div class="pb">
          <p class="empty">
            No {slot.squad ? 'squad' : slot.name.toLowerCase()} gear for {hero.name} yet.
          </p>
        </div>
      )}
      <PieceDetails armory={armory} hero={hero} />
    </>
  );
}
