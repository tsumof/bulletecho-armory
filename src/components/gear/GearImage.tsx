import type { ComponentChildren } from 'preact';
import type { Catalog } from '../../lib/data/catalog';
import { gearImageStyle } from '../../lib/domain/sprites';
import { images } from '../../lib/state/images';

interface Props {
  catalog: Catalog;
  pieceId: string;
  /** Shown when the piece has no image yet. */
  children?: ComponentChildren;
}

/** A gear piece's image from the sprite sheet. */
export function GearImage({ catalog, pieceId, children }: Props) {
  const style = gearImageStyle(catalog, images.value.gear, pieceId);
  return style ? <span class="gimg" aria-hidden="true" style={style} /> : <>{children}</>;
}
