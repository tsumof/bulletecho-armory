import type { CategoryId } from '../../lib/data/types';
import type { Position } from '../../lib/domain/constants';
import { tierOf } from '../../lib/domain/mods';
import { cx } from '../../lib/utils/cx';
import { hexPoints } from '../../lib/utils/hex';
import { ModGlyph } from './ModGlyph';

/** A category's hex in the overview: tier-coloured when a mod is equipped. */
export const HexIcon = ({ heroId, cat, pos }: { heroId: string; cat: CategoryId; pos: Position | null }) => (
  <svg class={cx('hexicon', pos && `t-${tierOf(pos)} is-on`)} viewBox="-50 -50 100 100" aria-hidden="true">
    <polygon class="hx-o" points={hexPoints(46)} />
    <ModGlyph heroId={heroId} cat={cat} pos={pos} size={68} fallback={48} />
  </svg>
);
