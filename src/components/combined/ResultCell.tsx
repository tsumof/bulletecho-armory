import type { StatId } from '../../lib/data/types';
import { fmtRow } from '../../lib/domain/format';
import { statResult, type BuildCtx, type Source } from '../../lib/domain/results';

interface Props {
  ctx: BuildCtx;
  stat: StatId;
  srcs: Source[];
  cls: string;
}

/** The Result cell: base → result per base row, with the calculation as a tooltip, or — with the reason. */
export function ResultCell({ ctx, stat, srcs, cls }: Props) {
  const r = statResult(ctx, stat, srcs);
  if (r.why !== undefined) {
    return (
      <td class="num res" title={r.why}>
        <span class="zero">—</span>
      </td>
    );
  }
  const lines = r.lines.filter((l) => !l.hide);
  const formulas = lines.map((l) => (l.label ? `${l.label}: ` : '') + l.formula).join('\n');
  return (
    <td class="num res" title={`${formulas}\n\n${r.from}`}>
      {lines.map((l) => (
        <span key={l.row} class="res-line">
          {l.label && <span class="res-lbl">{l.label}</span>}
          <span class="res-base">{fmtRow(l.base, l.row)} →</span> <b class={cls}>{fmtRow(l.value, l.row)}</b>
        </span>
      ))}
    </td>
  );
}
