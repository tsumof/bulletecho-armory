import { modGlyph } from '../../lib/domain/sprites';
import { images } from '../../lib/state/images';
import type { CategoryId } from '../../lib/data/types';
import type { Position } from '../../lib/domain/constants';

interface Props {
  heroId: string;
  cat: CategoryId;
  pos: Position | null;
  size: number;
  /** Size of the category glyph shown when the sheet has none for this mod. */
  fallback: number;
}

/** The game's glyph for a mod from the sprite sheet, or the builder's own category glyph without one. Goes inside an svg. */
export function ModGlyph({ heroId, cat, pos, size, fallback }: Props) {
  const glyph = modGlyph(images.value.mods, heroId, cat, pos);
  if (!glyph) {
    return (
      <use class="glyph" href={`#g-${cat}`} x={-fallback / 2} y={-fallback / 2} width={fallback} height={fallback} />
    );
  }
  return (
    <svg class="glyph sprite" x={-size / 2} y={-size / 2} width={size} height={size} viewBox={glyph.viewBox}>
      <image href={glyph.href} width={glyph.width} height={glyph.height} />
    </svg>
  );
}
