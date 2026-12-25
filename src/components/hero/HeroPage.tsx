import { useRef } from 'preact/hooks';
import type { Hero } from '../../lib/data/types';
import type { Armory } from '../../lib/state/armory';
import { revealIfHidden } from '../../lib/utils/reveal';
import { CombinedPanel } from '../combined/CombinedPanel';
import { GearPicker } from '../gear/GearPicker';
import { ModPicker } from '../mods/ModPicker';
import { Footer } from '../layout/Footer';
import { BuildOverview } from './BuildOverview';
import { HeroHeader } from './HeroHeader';

/** The whole build on one page: header, overview and picker side by side, the combined effects underneath. */
export function HeroPage({ armory, hero }: { armory: Armory; hero: Hero }) {
  const picker = useRef<HTMLElement>(null);
  const mods = armory.pickKind.value === 'mod';
  return (
    <>
      <HeroHeader armory={armory} hero={hero} />
      <div class="build">
        <section class="panel overview" aria-label="Build overview">
          <BuildOverview armory={armory} hero={hero} onPick={() => revealIfHidden(picker.current)} />
        </section>
        <section class="panel picker" ref={picker} aria-label={mods ? 'Mod picker' : 'Gear picker'}>
          {mods ? <ModPicker armory={armory} hero={hero} /> : <GearPicker armory={armory} hero={hero} />}
        </section>
      </div>
      <section class="panel combined" aria-label="Gear and mods combined">
        <CombinedPanel armory={armory} />
      </section>
      <Footer />
    </>
  );
}
