import type { Armory } from '../../lib/state/armory';
import { Icon } from '../common/Icon';
import { IconButton } from '../common/IconButton';
import { Footer } from '../layout/Footer';
import { Link } from '../layout/Link';
import { GearCostTable } from './GearCostTable';
import { HeroCard } from './HeroCard';

/**
 * The start page: every hero as a card, grouped by class, then the gear upgrade cost table. For a shared collection,
 * only the heroes with a shared build.
 */
export function HeroCollection({ armory }: { armory: Armory }) {
  const { catalog } = armory;
  const { classes, heroes: all } = catalog.roster;
  const shared = armory.shared.value;
  const heroes = shared ? all.filter((h) => shared.builds.has(h.id)) : all;
  return (
    <>
      <header class="topbar">
        {shared && (
          <Link armory={armory} class="back" href="/" aria-label="Open your hero collection">
            <Icon id="i-back" />
          </Link>
        )}
        <div>
          <h1 class="title">
            {shared ? 'Shared Collection' : 'Hero Collection'}
            <span class="count">{heroes.length}</span>
          </h1>
          {shared && <p class="sub">Someone's builds. Your own saved builds are not changed.</p>}
        </div>
        {!shared && <ShareButton armory={armory} />}
      </header>
      {classes.map((cls) => {
        const ofClass = heroes.filter((h) => h.class === cls.id);
        if (!ofClass.length) return null;
        return (
          <section key={cls.id} aria-labelledby={`sec-${cls.id}`}>
            <h2 class="cls-h" id={`sec-${cls.id}`}>
              <span class="banner">
                <Icon id={`c-${cls.id}`} />
                {cls.name}s
              </span>
              <span class="count">{ofClass.length}</span>
            </h2>
            <div class="cards">
              {ofClass.map((h) => (
                <HeroCard
                  key={h.id}
                  armory={armory}
                  hero={h}
                  className={cls.name}
                  faction={catalog.factionName(h.faction)}
                />
              ))}
            </div>
          </section>
        );
      })}
      {!shared && <GearCostTable armory={armory} />}
      <Footer />
    </>
  );
}

/** Copies one link with every saved build. */
function ShareButton({ armory }: { armory: Armory }) {
  const none = !armory.saved.collectionPath();
  return (
    <IconButton
      icon="i-link"
      label="Copy link to your saved builds"
      disabled={none}
      tip={{
        id: 'share-tip',
        text: none
          ? 'Nothing to share yet. Save a build on a hero page, then share all your saved builds with one link.'
          : 'Copy one link with all your saved builds.',
        class: 'topbar-end',
      }}
      onClick={() => void armory.copyCollectionLink()}
    />
  );
}
