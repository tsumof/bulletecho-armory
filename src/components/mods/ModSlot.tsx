import type { CategoryId, Hero } from '../../lib/data/types';
import type { Position } from '../../lib/domain/constants';
import { lineLabel, modAt, tierOf } from '../../lib/domain/mods';
import { cx } from '../../lib/utils/cx';
import { HexIcon } from './HexIcon';

interface Props {
  hero: Hero;
  category: { id: CategoryId; name: string };
  /** The equipped mod. */
  pos: Position | null;
  /** Open in the picker. */
  picked: boolean;
  onOpen: () => void;
}

/** One mod category in the overview: its hex, and the equipped mod's position, name and line. */
export const ModSlot = ({ hero, category, pos, picked, onOpen }: Props) => (
  <button class={cx('slot', picked && 'is-pick')} aria-current={picked} onClick={onOpen}>
    <HexIcon heroId={hero.id} cat={category.id} pos={pos} />
    <span class="slot-body">
      <span class="slot-cat">{category.name}</span>
      {pos ? (
        <span class="slot-head">
          <span class={`slot-name t-${tierOf(pos)}`}>
            <span class="pos">{pos}</span>
            {modAt(hero, category.id, pos).name}
          </span>
          <span class="line-lbl">{lineLabel(pos)}</span>
        </span>
      ) : (
        <span class="slot-empty">Empty</span>
      )}
    </span>
  </button>
);
