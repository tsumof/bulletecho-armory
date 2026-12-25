import type { Hero } from './types';

// Each hero file becomes its own chunk with a content-hashed name, loaded when the hero is opened.
const loaders = import.meta.glob<Hero>('/data/heroes/*.json', { import: 'default' });

const cache = new Map<string, Promise<Hero>>();

/** Loads a hero file by id. Rejects when there is no file for the hero. */
export function loadHero(id: string): Promise<Hero> {
  let p = cache.get(id);
  if (!p) {
    const load = loaders[`/data/heroes/${id}.json`];
    p = load ? load() : Promise.reject(new Error(`data/heroes/${id}.json: not found`));
    cache.set(id, p);
  }
  return p;
}

/** Ids of every hero with a data file. */
export const heroFileIds = (): string[] =>
  Object.keys(loaders).map((k) => k.slice('/data/heroes/'.length, -'.json'.length));
