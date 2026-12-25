import type { ScreenCell } from '../../lib/domain/heroScreen';

/** A value on the hero screen view: as it is, changed (with the base value before it), or changed by an unknown amount. */
export function ScreenValue({ cell }: { cell: ScreenCell }) {
  if (cell.kind === 'plain') return <span class="gs-val">{cell.text}</span>;
  if (cell.kind === 'unknown') {
    return (
      <span class="gs-val gs-unk" title={cell.title}>
        {cell.text} <b>?</b>
      </span>
    );
  }
  return (
    <span class="gs-val" title={cell.title}>
      <span class="gs-was">{cell.was}</span> <b class={cell.cls}>{cell.text}</b>
    </span>
  );
}
