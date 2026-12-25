import type { Hero } from '../../lib/data/types';
import { modAt, pathTo, tierOf } from '../../lib/domain/mods';
import { GEO, TREE_LINES, TREE_NODES } from '../../lib/domain/tree';
import type { Armory } from '../../lib/state/armory';
import { cx } from '../../lib/utils/cx';
import { hexPoints } from '../../lib/utils/hex';
import { CheckMark } from '../common/CheckMark';
import { ModGlyph } from './ModGlyph';

const { R } = GEO;

/**
 * A category's hex tree: 3 lines of 4 tiers, then the 2 Mythic mods on a bus below. The equipped mod has a
 * check mark and the mods leading to it are lit. Click selects; double click or tap equips or removes.
 */
export function ModTree({ armory, hero }: { armory: Armory; hero: Hero }) {
  const category = armory.category.value;
  const equipped = armory.build.value[category];
  const path = new Set(equipped ? pathTo(equipped) : []);
  return (
    <svg
      class="tree"
      viewBox={`0 0 ${GEO.width} ${GEO.height}`}
      role="group"
      aria-label={`${armory.catalog.catName(category)} mod tree`}
    >
      {TREE_LINES.map(({ lights, ...line }, i) => (
        <line key={i} class={cx('conn', lights.some((p) => path.has(p)) && 'is-lit')} {...line} />
      ))}
      {TREE_NODES.map(({ pos, x, y }) => {
        const tier = tierOf(pos);
        const isEquipped = equipped === pos;
        const isSelected = armory.selected.value === pos;
        return (
          <g
            key={pos}
            class={cx('node', `t-${tier}`, path.has(pos) && 'is-lit', isEquipped && 'is-eq', isSelected && 'is-sel')}
            transform={`translate(${x} ${y})`}
            role="button"
            tabindex={0}
            aria-pressed={isSelected}
            aria-label={`${modAt(hero, category, pos).name}, tier ${tier}${isEquipped ? ', equipped' : ''}`}
            data-pos={pos}
            onClick={() => armory.selectNode(pos)}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return;
              e.preventDefault();
              armory.selectNode(pos, true);
            }}
          >
            <polygon class="ring" points={hexPoints(R + 6)} />
            <polygon class="hx-o" points={hexPoints(R)} />
            <polygon class="hx-i" points={hexPoints(R - 6)} />
            <ModGlyph heroId={hero.id} cat={category} pos={pos} size={38} fallback={26} />
            {isEquipped && (
              <g class="check" transform="translate(18 -20)">
                <CheckMark />
              </g>
            )}
            {isSelected && <path class="marker" d={`M-9 ${-R - 17}h18l-9 11z`} />}
          </g>
        );
      })}
    </svg>
  );
}
