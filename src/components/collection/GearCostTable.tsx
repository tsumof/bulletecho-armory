import type { ComponentChildren } from 'preact';
import type { GearType } from '../../lib/data/types';
import { KINDS, RANKS, rankName } from '../../lib/domain/constants';
import { costTable, sumSteps, type CostKey } from '../../lib/domain/costs';
import { fmtInt } from '../../lib/domain/format';
import type { Armory } from '../../lib/state/armory';
import { cx } from '../../lib/utils/cx';
import { RankTag } from '../common/RankTag';

/**
 * Copies and Nuts to upgrade one gear piece to the next rank, per gear type. Picking the rank a piece is at
 * splits the totals into what was spent to reach it and what is still needed to reach Divine.
 */
export function GearCostTable({ armory }: { armory: Armory }) {
  const costs = armory.catalog.gears.upgradeCosts;
  const table = costTable(costs);
  if (!costs || !table) return null;

  const at = armory.costRank.value;
  const from = at === null ? '' : rankName(RANKS[at].id);
  // A Copies and a Nuts cell for every gear type.
  const cells = (content: (type: GearType, key: CostKey) => ComponentChildren) =>
    table.types.flatMap((t) => [
      <td key={`${t}-copies`} class="num grp-start">
        {content(t, 'copies')}
      </td>,
      <td key={`${t}-nuts`} class="num c-alt">
        {content(t, 'nuts')}
      </td>,
    ]);

  return (
    <section class="gcosts" aria-labelledby="sec-gcosts">
      <h2 class="cls-h" id="sec-gcosts">
        <span class="banner">Gear upgrade costs</span>
      </h2>
      <div class="panel">
        <div class="pb">
          <p class="hint hint-tight">
            Copies of the same piece plus Nuts to upgrade one piece to the next rank. Pick the rank your piece is at to
            see what it still needs to reach Divine; pick it again to reset.
            {table.missing.length > 0 && ` ${table.missing.join(' and ')} gear costs aren't known yet.`}
          </p>
          <div class="tscroll">
            <table class="ctable gcost">
              <colgroup>
                <col class="c-step" />
                {table.types.flatMap((t) => [<col key={`${t}-copies`} />, <col key={`${t}-nuts`} />])}
              </colgroup>
              <thead>
                <tr>
                  <th rowSpan={2} scope="col">
                    Upgrade
                  </th>
                  {table.types.map((t) => (
                    <th key={t} class="grp-start" colSpan={2} scope="colgroup">
                      {KINDS[t]}
                    </th>
                  ))}
                </tr>
                <tr>
                  {table.types.flatMap((t) => [
                    <th key={`${t}-copies`} class="num grp-start">
                      Copies
                    </th>,
                    <th key={`${t}-nuts`} class="num c-alt">
                      Nuts
                    </th>,
                  ])}
                </tr>
              </thead>
              <tbody>
                {/* A click anywhere on a row picks it; the button's click bubbles up to the row. */}
                {table.steps.map((step, i) => (
                  <tr
                    key={step.from}
                    class={cx('crow', at !== null && i < at && 'is-spent', at === i && 'is-cur')}
                    onClick={() => armory.pickCostRank(i)}
                  >
                    <th scope="row">
                      <button class="cstep" aria-pressed={at === i} aria-label={`My piece is ${rankName(step.from)}`}>
                        <RankTag rank={step.from} />
                        <span aria-hidden="true">→</span>
                        <RankTag rank={step.to} />
                      </button>
                    </th>
                    {cells((t, k) => fmtInt(step.cells[t][k]))}
                  </tr>
                ))}
              </tbody>
              <tfoot>
                {/* Always two rows, so picking a rank never changes the table's height. */}
                <tr class="is-spent-sum">
                  <th scope="row">{at === null ? 'Spent so far' : `Spent to reach ${from}`}</th>
                  {cells((t, k) => (at ? `−${fmtInt(sumSteps(costs, t, k, 0, at))}` : '—'))}
                </tr>
                <tr class={cx(at !== null && 'is-need')}>
                  <th scope="row">{at === null ? 'Total to Divine' : `Needed from ${from} to Divine`}</th>
                  {cells((t, k) => (
                    <b>{fmtInt(sumSteps(costs, t, k, at ?? 0, table.steps.length))}</b>
                  ))}
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
