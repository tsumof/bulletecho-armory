import type { Hero } from '../../lib/data/types';
import { fmtVal } from '../../lib/domain/format';
import { impactClass, lineLabel, modAt, tierOf } from '../../lib/domain/mods';
import type { Armory } from '../../lib/state/armory';
import { SelectionPanel } from '../common/SelectionPanel';

/** The selected mod, under the tree: position id, name, line, effects and Equip or Remove. */
export function ModDetails({ armory, hero }: { armory: Armory; hero: Hero }) {
  const category = armory.category.value;
  const selected = armory.selected.value;
  const equipped = armory.build.value[category];
  if (!selected) {
    return (
      <div class="sel">
        <p class="empty">Select a mod in the tree to see its effects.</p>
      </div>
    );
  }
  const mod = modAt(hero, category, selected);
  const isEquipped = equipped === selected;
  return (
    <SelectionPanel
      noun="mod"
      title={
        <span class={`banner t-${tierOf(selected)}`}>
          <span class="pos">{selected}</span>
          {mod.name}
        </span>
      }
      where={lineLabel(selected)}
      equipped={isEquipped}
      replaces={equipped && !isEquipped && modAt(hero, category, equipped).name}
      onEquip={() => armory.equipSelected()}
      onRemove={() => armory.removeMod()}
    >
      <ul class="fx">
        {mod.modifications.map((m, i) => (
          <li key={i}>
            <span>{armory.catalog.statById[m.stat]?.name ?? m.stat}</span>
            <b class={impactClass(m)}>{fmtVal(m.value, m.unit)}</b>
          </li>
        ))}
      </ul>
    </SelectionPanel>
  );
}
