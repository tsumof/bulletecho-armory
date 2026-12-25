import { Fragment } from 'preact';
import type { Unit } from '../../lib/data/types';
import { fmtVal } from '../../lib/domain/format';

/** Gear totals side by side, one per unit, since a percentage and a fixed change can't be added: +18% · +10. */
export const UnitValues = ({ totals }: { totals: [Unit, number][] }) => (
  <>
    {totals.map(([unit, value], i) => (
      <Fragment key={unit}>
        {i > 0 && ' · '}
        <b class="good">{fmtVal(value, unit)}</b>
      </Fragment>
    ))}
  </>
);
