import type { ComponentChildren } from 'preact';

/** A picker's heading: the open slot or category, and what is equipped in it on the right. */
export const PickerHeader = ({ title, children }: { title: string; children?: ComponentChildren }) => (
  <div class="ph">
    <span>{title}</span>
    {children || <span class="ph-mod is-none">Nothing equipped</span>}
  </div>
);
