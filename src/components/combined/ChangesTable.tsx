import { changeGroups, type GearTotals, type ModTotals } from '../../lib/domain/changes';
import { rankName } from '../../lib/domain/constants';
import { fmtVal } from '../../lib/domain/format';
import { reachedSets } from '../../lib/domain/gear';
import { baseTierId, noBase, type BuildCtx, type Sources } from '../../lib/domain/results';
import type { Armory } from '../../lib/state/armory';
import { ResultCell } from './ResultCell';
import { UnitValues } from './UnitValues';

interface Props {
  armory: Armory;
  ctx: BuildCtx;
  mods: ModTotals;
  gear: GearTotals;
  sources: Sources;
}

/**
 * Mods, Gear and Total per stat, grouped under the bar headings, with the Result on the hero's base values.
 * A percentage is only added to a percentage and a fixed change to a fixed change: where a stat has both,
 * the Gear cell shows each part and Total shows —.
 */
export function ChangesTable({ armory, ctx, mods, gear, sources }: Props) {
  const { catalog, hero } = ctx;
  const tierId = baseTierId(hero, ctx.tierPick);
  const groups = changeGroups(catalog, { dirs: armory.dirs.value, units: armory.units.value }, mods, gear);
  if (!groups.length) {
    return (
      <p class="empty">
        {reachedSets(catalog, ctx.gear).length
          ? 'No known values for the equipped gear yet.'
          : 'Nothing equipped yet. Pick a gear slot or a weapon mod above to start the build.'}
      </p>
    );
  }
  const mixed = groups.some((g) => g.rows.some((r) => !r.total));
  return (
    <>
      <div class="tscroll">
        <table class="ctable">
          <thead>
            <tr>
              <th>Effect</th>
              <th class="num">Mods</th>
              <th class="num">Gear</th>
              <th class="num">Total</th>
              <th class="num" title={`${tierId ? `${rankName(tierId)} base` : 'Base'} values with the build applied`}>
                Result
              </th>
            </tr>
          </thead>
          <tbody>
            {groups.map((g) => [
              <tr key={g.name} class="grp-row">
                <th colSpan={5}>{g.name}</th>
              </tr>,
              ...g.rows.map(({ stat, mod, gear, total }) => (
                <tr key={stat.id}>
                  <td>{stat.name}</td>
                  <td class="num">{mod ? <b class={mod.cls}>{fmtVal(mod.value, mod.unit)}</b> : '—'}</td>
                  <td class="num">{gear.length ? <UnitValues totals={gear} /> : '—'}</td>
                  {total ? (
                    <td class="num">
                      <b class={total.cls}>{fmtVal(total.value, total.unit)}</b>
                    </td>
                  ) : (
                    <td class="num" title="Different units, not added">
                      —
                    </td>
                  )}
                  <ResultCell ctx={ctx} stat={stat.id} srcs={sources.get(stat.id) ?? []} cls={total?.cls ?? ''} />
                </tr>
              )),
            ])}
          </tbody>
        </table>
      </div>
      <p class="hint">
        Total adds the changes up: a percentage only to a percentage, and a fixed change to a fixed change
        {mixed && '; where the units differ, Total shows —'}. Gear totals include the set bonuses that apply.
      </p>
      <p class="hint">
        {tierId ? (
          <>
            Result applies the build to {hero.name}'s {rankName(tierId)} base values, as the hero screen shows them
            without gear or mods. Fixed changes are added. Each percentage multiplies the value on its own, so +13% and
            +9% give ×1.13 × 1.09, not +22%.{' '}
            <span class="hint-mouse">Hover a result to see its calculation, or a — to see why there is none.</span> The
            game keeps some bonuses more precise than it shows them, so a result can be 1 or 2 off in its last digit.
          </>
        ) : (
          `${noBase(hero.name)} Result needs them from the hero screen.`
        )}
      </p>
    </>
  );
}
