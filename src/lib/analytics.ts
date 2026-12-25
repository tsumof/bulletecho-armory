/** Page views for Vercel Web Analytics. Vercel's own tracking would count every change to a build, as each one changes the URL. */
import { effect } from '@preact/signals';
import { inject, pageview } from '@vercel/analytics';
import type { Armory } from './state/armory';

/** Loads Vercel's script and reports each page once when it opens. Editing the build isn't a page view. */
export function trackPages(armory: Armory): () => void {
  inject({ disableAutoTrack: true });
  return effect(() => {
    const page = armory.page.value;
    const hero = armory.heroId.value;
    // A shared collection's code stays out of the statistics, like a build's.
    if (page === 'collection' && armory.shared.value) pageview({ route: '/collection/[code]', path: '/collection' });
    else if (page === 'collection') pageview({ route: '/', path: '/' });
    else if (page === 'hero' && hero) pageview({ route: '/hero/[hero]', path: `/hero/${hero}` });
  });
}
