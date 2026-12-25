import type { Hero } from '../../lib/data/types';
import { PRIVATE_SLOTS, SQUAD_SLOTS, type Slot } from '../../lib/domain/constants';
import type { Armory } from '../../lib/state/armory';
import { GearTile } from '../gear/GearTile';
import { ModSlot } from '../mods/ModSlot';

interface Props {
  armory: Armory;
  hero: Hero;
  /** Called after a tile or a mod was opened in the picker. */
  onPick: () => void;
}

/**
 * The whole build at a glance: gear in the game's 3x3 grid (two rows of private gear, one of squad gear)
 * and the 4 weapon mods. Clicking a tile or a mod opens it in the picker.
 */
export function BuildOverview({ armory, hero, onPick }: Props) {
  const { catalog } = armory;
  const picking = armory.pickKind.value;
  const tiles = (slots: readonly Slot[]) =>
    slots.map((s) => {
      const worn = armory.gear.value[s.id];
      return (
        <GearTile
          key={s.id}
          catalog={catalog}
          slot={s}
          worn={worn}
          none={!worn && armory.piecesFor(s.id).length === 0}
          picked={picking === 'gear' && s.id === armory.gearSlot.value}
          onOpen={() => {
            armory.openSlot(s.id);
            onPick();
          }}
        />
      );
    });
  return (
    <>
      <div class="ph">Build</div>
      <div class="pb">
        <h3 class="sh sh-first">Private gear</h3>
        <div class="ggrid" role="group" aria-label="Private gear slots">
          {tiles(PRIVATE_SLOTS)}
        </div>
        <h3 class="sh">Squad gear</h3>
        <div class="ggrid" role="group" aria-label="Squad gear slots">
          {tiles(SQUAD_SLOTS)}
        </div>
        <h3 class="sh">Weapon mods</h3>
        <ul class="slots">
          {catalog.config.categories.map((c) => (
            <li key={c.id}>
              <ModSlot
                hero={hero}
                category={c}
                pos={armory.build.value[c.id]}
                picked={picking === 'mod' && c.id === armory.category.value}
                onOpen={() => {
                  armory.openCategory(c.id);
                  onPick();
                }}
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
