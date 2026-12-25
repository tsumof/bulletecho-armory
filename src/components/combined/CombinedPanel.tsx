import { plural } from '../../lib/domain/format';
import { sumGear } from '../../lib/domain/gear';
import { sumEffects } from '../../lib/domain/mods';
import { statSources } from '../../lib/domain/results';
import type { Armory, CombinedView } from '../../lib/state/armory';
import { SegmentedControl } from '../common/SegmentedControl';
import { CoilCostsDialog } from '../mods/CoilCostsDialog';
import { BaseBar } from './BaseBar';
import { ChangesTable } from './ChangesTable';
import { HeroScreenView } from './HeroScreenView';
import { SetsList } from './SetsList';

const VIEWS: [CombinedView, string][] = [
  ['screen', 'Hero screen'],
  ['changes', 'Changes'],
];

/**
 * Gear and mods combined: the sets with bonuses applied, then the Hero screen view or the Changes table,
 * both starting from the hero's base values.
 */
export function CombinedPanel({ armory }: { armory: Armory }) {
  const ctx = armory.ctx.value;
  if (!ctx) return null;
  const view = armory.combinedView.value;
  const mods = sumEffects(ctx.hero, ctx.build);
  const gear = sumGear({
    catalog: ctx.catalog,
    heroId: ctx.hero.id,
    gear: ctx.gear,
    tier: armory.baseTierId.value,
  });
  const sources = statSources(ctx);
  const hasChanges = mods.size > 0 || gear.totals.size > 0;
  const one = gear.unknown === 1;
  return (
    <>
      <div class="ph ph-wrap">
        <span>Gear and mods combined</span>
        <span class="ph-tools">
          <SegmentedControl
            label="Combined view"
            options={VIEWS}
            value={view}
            onPick={(id) => armory.setCombinedView(id)}
          />
          <button
            class="btn btn-ghost ph-btn"
            onClick={() => {
              armory.costsOpen.value = true;
            }}
          >
            Coil costs
          </button>
        </span>
      </div>
      <div class="pb">
        <SetsList ctx={ctx} />
        {(view === 'screen' || hasChanges) && <BaseBar armory={armory} />}
        {view === 'screen' ? (
          <HeroScreenView armory={armory} ctx={ctx} sources={sources} />
        ) : (
          <ChangesTable armory={armory} ctx={ctx} mods={mods} gear={gear.totals} sources={sources} />
        )}
        {gear.unknown > 0 && (view === 'screen' || hasChanges) && (
          <p class="hint">
            {plural(gear.unknown, 'effect')} of the equipped gear {one ? 'has' : 'have'} no known value yet and{' '}
            {one ? 'is' : 'are'} left out.
          </p>
        )}
      </div>
      <CoilCostsDialog armory={armory} hero={ctx.hero} />
    </>
  );
}
