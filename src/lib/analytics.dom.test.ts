import { inject, pageview } from '@vercel/analytics';
import { expect, it, vi } from 'vitest';
import { trackPages } from './analytics';
import { catalog } from './data/catalog';
import { formatCollectionPath } from './encoding/link';
import { Armory } from './state/armory';
import { short } from '../test/links';

vi.mock('@vercel/analytics', () => ({ inject: vi.fn(), pageview: vi.fn() }));

it('reports each page once when it opens, and not when the build changes', async () => {
  const armory = new Armory();
  const stop = trackPages(armory);
  expect(inject).toHaveBeenCalledWith({ disableAutoTrack: true });
  expect(pageview).not.toHaveBeenCalled(); // still loading

  await armory.route('/');
  await armory.route('/lynx');
  await armory.route(short('/lynx/a4000000')); // the same hero with another build
  await armory.route('/flynt');
  await armory.route(formatCollectionPath(catalog, new Map([['lynx', { mods: 'a4000000', gear: '0'.repeat(27) }]]))!);
  await armory.route('/');
  stop();

  expect(vi.mocked(pageview).mock.calls.map(([view]) => view.path)).toEqual([
    '/',
    '/hero/lynx',
    '/hero/flynt',
    '/collection',
    '/',
  ]);
});
