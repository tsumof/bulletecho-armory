import { rankName } from '../../lib/domain/constants';
import type { Armory } from '../../lib/state/armory';
import { RankTag } from '../common/RankTag';
import { SegmentedControl } from '../common/SegmentedControl';

/** The line above both views that says which tier the base values are from, with a switch when there are two. */
export function BaseBar({ armory }: { armory: Armory }) {
  const id = armory.baseTierId.value;
  const tiers = armory.tiers.value;
  if (!id) return null;
  return (
    <div class="basebar">
      <span class="basebar-lbl">Base values</span>
      {tiers.length > 1 ? (
        <SegmentedControl
          label="Base values tier"
          options={tiers.map((t) => [t, rankName(t)] as const)}
          value={id}
          onPick={(t) => armory.setTier(t)}
        />
      ) : (
        <RankTag rank={id} />
      )}
    </div>
  );
}
