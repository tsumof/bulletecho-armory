import type { ClassId } from '../../lib/data/types';

/** The symbols in index.html: `i-` icons and `c-` class emblems. */
export type IconId = 'i-back' | 'i-link' | 'i-save' | 'i-reset' | 'i-coil' | `c-${ClassId}`;

export const Icon = ({ id, class: cls }: { id: IconId; class?: string }) => (
  <svg class={cls} aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);
