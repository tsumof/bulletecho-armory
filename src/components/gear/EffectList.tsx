import type { EffectRow } from '../../lib/domain/gear';

const UNKNOWN = {
  unknown: 'value not known yet',
  pick: 'pick a rank',
  unknownAtRank: 'not known at this rank',
};

/** Gear effects, one per line with the value on the right. Text-only effects (abilities) have no value. */
export const EffectList = ({ rows }: { rows: EffectRow[] }) => (
  <ul class="fx">
    {rows.map((r, i) => (
      <li key={i} class={r.off ? 'is-off' : ''}>
        <span>
          {r.name}
          {r.note && (
            <>
              {' '}
              <span class="fx-note">({r.note})</span>
            </>
          )}
        </span>
        {r.value.kind === 'value' ? (
          <b class={r.off ? '' : 'good'}>{r.value.text}</b>
        ) : (
          r.value.kind !== 'ability' && <b class="unk">{UNKNOWN[r.value.kind]}</b>
        )}
      </li>
    ))}
  </ul>
);
