import { heroPortraitStyle } from '../../lib/domain/sprites';
import { images } from '../../lib/state/images';
import type { RosterHero } from '../../lib/data/types';
import { CATS, SLOTS } from '../../lib/domain/constants';
import { isComplete } from '../../lib/domain/mods';
import { countCodes } from '../../lib/encoding/codes';
import { formatPath } from '../../lib/encoding/link';
import type { Armory } from '../../lib/state/armory';
import { Icon } from '../common/Icon';
import { RankTag } from '../common/RankTag';
import { Link } from '../layout/Link';

interface Props {
  armory: Armory;
  hero: RosterHero;
  className: string;
  faction: string;
}

/**
 * A hero in the collection, or in a shared one, where it opens the shared build. Heroes without complete data are
 * dimmed and don't open.
 */
export function HeroCard({ armory, hero, className, faction }: Props) {
  const complete = isComplete(hero);
  const portrait = heroPortraitStyle(images.value.heroes, hero.id);
  const shared = armory.shared.value?.builds.get(hero.id);
  // The card's line for the hero's shared or saved build: the tier it was saved at (a link doesn't say), and how many
  // mods and gear slots it fills.
  const saved = shared || !complete ? null : armory.saved.get(hero.id);
  const codes = shared ?? saved;
  const counts = codes && countCodes(codes);
  const body = (
    <>
      {portrait ? (
        <span class="card-icon" aria-hidden="true">
          <i style={portrait} />
        </span>
      ) : (
        <span class="card-initial" aria-hidden="true">
          {hero.name[0]}
        </span>
      )}
      <span class="card-name">{hero.name}</span>
      <Icon id={`c-${hero.class}`} class="card-cls" />
      <span class="card-foot">
        {!complete && <span class="tag tag-none">Incomplete data</span>}
        {counts && (
          <span class="card-saved" title={shared ? 'Shared build' : 'Saved build'}>
            {saved?.tier && <RankTag rank={saved.tier} />}
            <span>
              {counts.mods}/{CATS.length} mods · {counts.gear}/{SLOTS.length} gear
            </span>
          </span>
        )}
        <span>{faction}</span>
      </span>
    </>
  );
  return complete ? (
    <Link
      armory={armory}
      class={`card cls-${hero.class}`}
      href={shared ? formatPath(hero.id, shared) : `/${hero.id}`}
      aria-label={`${hero.name}, ${className}, ${faction}`}
    >
      {body}
    </Link>
  ) : (
    <div class={`card cls-${hero.class} is-none`}>{body}</div>
  );
}
