import type { Hero } from '../../lib/data/types';
import { KINDS, SLOTS } from '../../lib/domain/constants';
import { effectRow } from '../../lib/domain/gear';
import type { Armory } from '../../lib/state/armory';
import { SelectionPanel } from '../common/SelectionPanel';
import { EffectList } from './EffectList';
import { GearImage } from './GearImage';

/** The selected piece: image, effects at the chosen rank, Equip or Remove. */
export function PieceDetails({ armory, hero }: { armory: Armory; hero: Hero }) {
  const { catalog } = armory;
  const piece = armory.gearSel.value ? catalog.pieceById[armory.gearSel.value] : null;
  if (!piece) {
    return (
      <div class="sel">
        <p class="empty">Select a piece to see its effects.</p>
      </div>
    );
  }
  const rank = armory.shownRank.value;
  const worn = armory.gear.value[armory.gearSlot.value];
  const isEquipped = worn?.piece === piece.id;
  const where = [
    KINDS[piece.type],
    SLOTS.find((s) => s.id === piece.slot)?.name,
    piece.set && catalog.setById[piece.set].name,
  ];
  return (
    <SelectionPanel
      noun="piece"
      title={
        <span class="sel-title">
          <GearImage catalog={catalog} pieceId={piece.id} />
          <span class={`banner rk-banner r-${rank}`}>{piece.name}</span>
        </span>
      }
      where={where.filter(Boolean).join(' · ')}
      equipped={isEquipped}
      replaces={worn && !isEquipped && catalog.pieceById[worn.piece].name}
      onEquip={() => armory.equipPiece()}
      onRemove={() => armory.removePiece()}
    >
      <EffectList rows={piece.effects.map((e) => effectRow(catalog, hero.id, e, rank, false))} />
    </SelectionPanel>
  );
}
