import type { Catalog } from '../../lib/data/catalog';
import { rankName, type Slot } from '../../lib/domain/constants';
import { initials } from '../../lib/domain/format';
import type { Equipped } from '../../lib/domain/gear';
import { cx } from '../../lib/utils/cx';
import { GearImage } from './GearImage';

interface Props {
  catalog: Catalog;
  slot: Slot;
  worn: Equipped | null;
  /** The hero has no gear for this slot yet. */
  none: boolean;
  /** Open in the picker. */
  picked: boolean;
  onOpen: () => void;
}

/** One gear slot in the overview grid: the worn piece's image (or initials) in its rank colour, or the slot name. */
export function GearTile({ catalog, slot, worn, none, picked, onOpen }: Props) {
  const name = worn && catalog.pieceById[worn.piece].name;
  const status = worn ? `${name}, ${rankName(worn.rank)}` : none ? 'no gear for this hero yet' : 'empty';
  const label = `${slot.name}: ${status}`;
  return (
    <button
      class={cx('gslot', worn && `is-on r-${worn.rank}`, none && 'is-dim', picked && 'is-pick')}
      aria-current={picked}
      aria-label={label}
      title={label}
      onClick={onOpen}
    >
      {worn && name ? (
        <GearImage catalog={catalog} pieceId={worn.piece}>
          <span class="ini">{initials(name)}</span>
        </GearImage>
      ) : (
        <span class="gname">{slot.name}</span>
      )}
    </button>
  );
}
