import type { Hero } from '../../lib/data/types';
import { modAt, tierOf } from '../../lib/domain/mods';
import type { Armory } from '../../lib/state/armory';
import { PickerHeader } from '../common/PickerHeader';
import { ModDetails } from './ModDetails';
import { ModTree } from './ModTree';

/** The mod category open in the picker: its hex tree, then the selected mod. */
export function ModPicker({ armory, hero }: { armory: Armory; hero: Hero }) {
  const category = armory.category.value;
  const equipped = armory.build.value[category];
  return (
    <>
      <PickerHeader title={armory.catalog.catName(category)}>
        {equipped && <span class={`ph-mod t-${tierOf(equipped)}`}>{modAt(hero, category, equipped).name}</span>}
      </PickerHeader>
      <ModTree armory={armory} hero={hero} />
      <ModDetails armory={armory} hero={hero} />
    </>
  );
}
