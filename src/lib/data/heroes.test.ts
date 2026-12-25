import { describe, expect, it } from 'vitest';
import { heroFileIds, loadHero } from './heroes';

describe('hero files', () => {
  it('loads a hero file once and rejects unknown heroes', async () => {
    expect(heroFileIds()).toContain('lynx');
    expect(await loadHero('lynx')).toBe(await loadHero('lynx'));
    await expect(loadHero('nobody')).rejects.toThrow('data/heroes/nobody.json: not found');
  });
});
