import { heroPortraitStyle } from '../../lib/domain/sprites';
import { images } from '../../lib/state/images';
import type { Hero } from '../../lib/data/types';
import type { Armory } from '../../lib/state/armory';
import { Icon } from '../common/Icon';
import { IconButton } from '../common/IconButton';
import { Link } from '../layout/Link';

/** What saving does right now, shown under the button on hover or keyboard focus. */
function saveTip(armory: Armory, name: string): string {
  if (!armory.saved.canSave)
    return "Saving keeps a build in this browser, but this browser doesn't allow local storage.";
  if (armory.isSaved)
    return `This build is saved in this browser and opens again when you come back to ${name}. Reset, then Save to remove it.`;
  if (armory.isEmpty.value)
    return armory.hasSaved
      ? `Save the empty build to remove the build saved for ${name}.`
      : `Nothing to save yet. Saving keeps the build in this browser and opens it again when you come back to ${name}.`;
  return armory.hasSaved
    ? `Save this build in this browser. It replaces the build saved for ${name} and opens again when you come back.`
    : `Save this build in this browser. It opens again when you come back to ${name}.`;
}

export function HeroHeader({ armory, hero }: { armory: Armory; hero: Hero }) {
  const { catalog } = armory;
  const faction = catalog.heroById.get(hero.id)?.faction;
  const portrait = heroPortraitStyle(images.value.heroes, hero.id);
  const empty = armory.isEmpty.value;
  const shared = armory.shared.value;
  return (
    <header class="topbar hero-top">
      <Link
        armory={armory}
        class="back"
        href={shared?.path ?? '/'}
        aria-label={`Back to ${shared ? 'shared' : 'hero'} collection`}
      >
        <Icon id="i-back" />
      </Link>
      <div class="hero-id">
        <span class={`avatar cls-${hero.class}`} aria-hidden="true">
          {portrait ? <i style={portrait} /> : hero.name[0]}
        </span>
        <div>
          <h1 class="title">{hero.name}</h1>
          <p class="sub">
            {catalog.className(hero.class)} · {faction && catalog.factionName(faction)}
          </p>
        </div>
      </div>
      <div class="hdr-actions">
        <IconButton
          icon="i-save"
          label="Save build"
          class={armory.isSaved && 'is-saved'}
          disabled={!armory.saved.canSave || (empty && !armory.hasSaved)}
          tip={{ id: 'save-tip', text: saveTip(armory, hero.name) }}
          onClick={() => armory.save()}
        />
        <IconButton
          icon="i-reset"
          label="Reset build"
          title="Reset build"
          disabled={empty}
          onClick={() => armory.reset()}
        />
        <IconButton
          icon="i-link"
          label="Copy link to this build"
          title="Copy link"
          onClick={() => void armory.copyLink()}
        />
      </div>
    </header>
  );
}
