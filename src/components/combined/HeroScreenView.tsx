import type { Value, WeaponStatId } from '../../lib/data/types';
import { rankName } from '../../lib/domain/constants';
import { SCREEN_OVERVIEW, SCREEN_PARAMS, screenCell, unitTotals } from '../../lib/domain/heroScreen';
import {
  baseTier,
  baseTierId,
  noBase,
  rowResults,
  rowsOf,
  type BuildCtx,
  type Sources,
} from '../../lib/domain/results';
import type { Armory } from '../../lib/state/armory';
import { ScreenValue } from './ScreenValue';
import { UnitValues } from './UnitValues';

/**
 * The hero's base values with the build applied, laid out like the game's hero screen: the weapon panel on
 * the left, the overview and Hero Parameters on the right, so they can be compared row by row.
 */
export function HeroScreenView({ armory, ctx, sources }: { armory: Armory; ctx: BuildCtx; sources: Sources }) {
  const { catalog, hero } = ctx;
  const tier = baseTier(hero, ctx.tierPick);
  const tierId = baseTierId(hero, ctx.tierPick);
  if (!tier || !tierId) return <p class="empty">{noBase(hero.name)} Result needs them from the hero screen.</p>;

  const results = rowResults(ctx, sources);
  const params = tier.hero as unknown as Record<string, Value | undefined>;
  const value = (row: string, base: Value | undefined) => (
    <ScreenValue cell={screenCell(row, base, results, armory.dirs.value)} />
  );
  const overview = SCREEN_OVERVIEW.filter(([k]) => params[k] !== undefined);
  // Gear stats the hero screen has no row for, such as regen and pickup times, as the build's totals.
  const off = [...sources].filter(([stat]) => !rowsOf(catalog, stat).length);

  return (
    <>
      <div class="gscreen">
        <div class="gs-col">
          <div class="gs-head">{hero.weaponType}</div>
          {Object.entries(tier.weapon).map(([group, stats]) => {
            const ids = Object.keys(stats) as WeaponStatId[];
            return [
              <div key={group} class="gs-grp">
                {catalog.statById[ids[0]]?.group}
              </div>,
              ...ids.map((id) => (
                <div key={id} class="gs-row">
                  <span class="gs-lbl">{catalog.statById[id]?.name ?? id}</span>
                  {value(id, stats[id])}
                </div>
              )),
            ];
          })}
        </div>
        <div class="gs-col">
          <div class="gs-head">
            {hero.name} <span class="gs-tier">{rankName(tierId)}</span>
          </div>
          {overview.length > 0 && (
            <div class="gs-ovs">
              {overview.map(([k, label]) => (
                <div key={k} class="gs-ov">
                  <span class="gs-lbl">{label}</span>
                  {value(k, params[k])}
                </div>
              ))}
            </div>
          )}
          <div class="gs-grp">Hero Parameters</div>
          {SCREEN_PARAMS.filter(([k]) => params[k] !== undefined).map(([k, label]) => (
            <div key={k} class="gs-row">
              <span class="gs-lbl">{label}</span>
              {value(k, params[k])}
            </div>
          ))}
          {off.length > 0 && <div class="gs-grp gs-off">Not on the hero screen</div>}
          {off.map(([stat, srcs]) => (
            <div key={stat} class="gs-row">
              <span class="gs-lbl">{catalog.gearStatById[stat]?.name ?? stat}</span>
              <span class="gs-val">
                <UnitValues totals={unitTotals(srcs)} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <p class="hint">
        {hero.name}'s {rankName(tierId)} hero screen with the build applied, row for row as the game shows it. A changed
        value shows the base value small before it. A ? marks a change that can't be worked out yet.{' '}
        <span class="hint-mouse">Hover a value to see its calculation or the reason.</span> Power and the rating bars
        aren't worked out. Values can be 1 or 2 off in their last digit, as the game keeps some bonuses more precise
        than it shows them.
      </p>
    </>
  );
}
