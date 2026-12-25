import { effectRow, reachedSets } from '../../lib/domain/gear';
import type { BuildCtx } from '../../lib/domain/results';
import { EffectList } from '../gear/EffectList';

/**
 * Sets with at least one bonus applied: pieces equipped out of the set size, then the bonuses reached,
 * read at the lowest equipped rank. The count already says which steps are reached, so there are no step labels.
 */
export function SetsList({ ctx }: { ctx: BuildCtx }) {
  const sets = reachedSets(ctx.catalog, ctx.gear);
  if (!sets.length) return null;
  return (
    <>
      <h3 class="sh sh-first">Sets</h3>
      <div class="sets">
        {sets.map((p) => [
          <div key={p.set.id} class="setrow">
            {p.count}/{p.size} {p.set.name}
          </div>,
          <EffectList
            key={`${p.set.id}-bonuses`}
            rows={p.reached.flatMap((b) => b.effects).map((e) => effectRow(ctx.catalog, ctx.hero.id, e, p.rank, true))}
          />,
        ])}
      </div>
    </>
  );
}
