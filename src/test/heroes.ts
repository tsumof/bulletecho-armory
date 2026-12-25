import { loadHero } from '../lib/data/heroes';
import type { Hero } from '../lib/data/types';

/** A real hero file, as the app loads it. */
export const hero = (id: string): Promise<Hero> => loadHero(id);
