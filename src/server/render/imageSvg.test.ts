import { describe, expect, it } from 'vitest';
import { catalog } from '../../lib/data/catalog';
import { parseImagePath } from './imagePath';
import { buildImageSvg, type Sheets } from './imageSvg';
import { short } from '../../test/links';

const sheets: Sheets = {
  heroes: { cols: 7, heroes: ['lynx'] },
  gear: { cols: 16, common: { tacticalOptics: 17 } },
};

const draw = (path: string, index = sheets) =>
  buildImageSvg(catalog, parseImagePath(catalog, `/img/builds${path}.png`)!, index, async (sheet, { col, row }) =>
    [sheet, col, row].join(':'),
  );
const hrefs = (svg: string) => [...svg.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
/** The tree nodes with the equipped mark, by their place in the tree. */
const equipped = (svg: string) =>
  [...svg.matchAll(/translate\((\d+) (\d+)\)" points="[^"]+" fill="#\w+" stroke="#fff"/g)].map((m) => [+m[1], +m[2]]);

describe('build image', () => {
  it('shows the hero, the private gear and the mods, with each position marked in its tree', async () => {
    const svg = await draw(short('/lynx/b3m20000-c45000000000000000000000000'));
    expect(hrefs(svg)).toEqual(['heroes:0:0', 'gear:1:1']);
    expect(svg).not.toContain('<text');
    // b3 is the middle line's third hex; m2 is the right Mythic mod.
    expect(equipped(svg)).toEqual([
      [120, 188],
      [155, 352],
    ]);
  });

  it('marks nothing without mods', async () => {
    const svg = await draw(short('/lynx/00000000-c45000000000000000000000000'));
    expect(hrefs(svg)).toEqual(['heroes:0:0', 'gear:1:1']);
    expect(equipped(svg)).toEqual([]);
  });

  it("leaves a missing image out and keeps the piece's rank colour", async () => {
    const svg = await draw(short('/lynx/a4000000-c45000000000000000000000000'), {
      heroes: { heroes: [] },
      gear: {},
    });
    expect(hrefs(svg)).toEqual([]);
    expect(svg).toContain('stroke="#e8700f"');
  });
});
