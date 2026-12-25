import { fmtInt } from '../../lib/domain/format';
import { Icon } from '../common/Icon';

export const Coil = ({ n }: { n: number }) => (
  <span class="coil">
    <Icon id="i-coil" />
    {fmtInt(n)}
  </span>
);
