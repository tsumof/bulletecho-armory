import { useLayoutEffect } from 'preact/hooks';
import { HeroCollection } from './components/collection/HeroCollection';
import { HeroPage } from './components/hero/HeroPage';
import { Toast } from './components/layout/Toast';
import type { Armory } from './lib/state/armory';

export function App({ armory }: { armory: Armory }) {
  const page = armory.page.value;
  const hero = armory.hero.value;
  const shared = page === 'collection' && armory.shared.value !== null;
  const scroll = armory.scroll.value;

  useLayoutEffect(() => {
    const name = hero ? hero.name : shared ? 'Shared collection' : '';
    document.title = `${name && `${name} · `}Armory · Bullet Echo`;
  }, [hero, shared]);
  // Runs after the page navigated to is in the document, so it is tall enough to scroll.
  useLayoutEffect(() => window.scrollTo(0, scroll.top), [scroll]);

  return (
    <>
      <main class="wrap">
        {page === 'loading' && <p class="empty">Loading…</p>}
        {page === 'error' && (
          <section class="panel error">
            <div class="ph">Could not load the data</div>
            <div class="pb">
              <p>{armory.error.value}</p>
              <p>Check your connection and reload the page.</p>
            </div>
          </section>
        )}
        {page === 'collection' && <HeroCollection armory={armory} />}
        {page === 'hero' && hero && <HeroPage armory={armory} hero={hero} />}
      </main>
      <Toast />
    </>
  );
}
