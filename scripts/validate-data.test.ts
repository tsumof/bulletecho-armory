import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { validateData } from './validate-data.ts';

const root = fileURLToPath(new URL('..', import.meta.url));
const img = join(root, 'public', 'img');

describe('validateData', () => {
  it('passes on the data in the repo, with no unit warnings', async () => {
    const { errors, warnings } = await validateData(join(root, 'data'), img);
    expect(errors).toEqual([]);
    expect(warnings.filter((w) => w.includes('mixes units'))).toEqual([]);
  });

  describe('on broken data', () => {
    let dir: string;
    beforeAll(async () => {
      dir = await mkdtemp(join(tmpdir(), 'armory-data-'));
      await cp(join(root, 'data'), dir, { recursive: true });
    });
    afterAll(() => rm(dir, { recursive: true, force: true }));

    const edit = async (file: string, fn: (json: any) => void) => {
      const path = join(dir, file);
      const original = await readFile(path, 'utf8');
      const json = JSON.parse(original);
      fn(json);
      await writeFile(path, JSON.stringify(json));
      return () => writeFile(path, original);
    };

    it('reports schema errors with the file and path', async () => {
      const restore = await edit('config.json', (c) => (c.tiers[0].coils = -1));
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors.some((e) => e.startsWith('config.json: /tiers/0/coils'))).toBe(true);
    });

    it('reports a mod that changes an unknown stat', async () => {
      const restore = await edit('heroes/lynx.json', (h) => {
        h.weaponTuning.muzzles.lines[0][0].modifications[0].stat = 'notAStat';
      });
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors.length).toBeGreaterThan(0);
      expect(errors.join('\n')).toContain('heroes/lynx.json');
    });

    it('warns when one hero mixes units for the same stat', async () => {
      const restore = await edit('heroes/mirage.json', (h) => {
        const mod = h.weaponTuning.sights.mythic[0].modifications.find(
          (x: { stat: string }) => x.stat === 'aimedFireSpread',
        );
        mod.unit = 'percentage';
      });
      const { errors, warnings } = await validateData(dir, img);
      await restore();
      expect(errors).toEqual([]);
      expect(warnings).toContain(
        'heroes/mirage.json: aimedFireSpread mixes units: fixed in sights a2, sights a3, sights a4; percentage in sights m1',
      );
    });

    it('reports a complete hero with a missing mod name', async () => {
      const restore = await edit('heroes/lynx.json', (h) => (h.weaponTuning.grips.mythic[1].name = ''));
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors).toContain(
        'heroes/lynx.json: grips m2 has no name or effects, but the roster says the data is complete',
      );
    });

    it('reports gear that changes a stat without a name', async () => {
      const restore = await edit('gears.json', (g) => {
        g.stats = g.stats.filter((s: { id: string }) => s.id !== 'ignitionLineArmorPenetration');
      });
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors).toEqual([
        'gears.json: piece shenjiScorchedEye effect 1 changes stat "ignitionLineArmorPenetration", which has no name in stats',
      ]);
    });

    it('reports two pieces with the same share-link code for one hero and slot', async () => {
      const restore = await edit('gears.json', (g) => {
        const optics = g.pieces.find((p: { id: string }) => p.id === 'tacticalOptics');
        optics.slugId = 'c1';
      });
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors.some((e) => e.includes('both with code c1'))).toBe(true);
    });

    it('reports a hero id that a page or folder already uses', async () => {
      const restore = await edit('roster.json', (r) => (r.heroes[0].id = 'compare'));
      const { errors, warnings } = await validateData(dir, img);
      await restore();
      expect(errors).toContain('roster.json: hero id "compare" is reserved for a page or folder');
      expect(warnings).toContain('img/previews/compare.png is missing');
    });

    it('reports a hero that is missing in linkOrder, and an unknown one', async () => {
      const restore = await edit('roster.json', (r) => (r.linkOrder[0] = 'nobody'));
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors).toContain('roster.json: alice is missing at the end of linkOrder');
      expect(errors).toContain('roster.json: linkOrder names unknown hero "nobody"');
    });

    it('reports a hero file the roster does not know', async () => {
      const restore = await edit('heroes/lynx.json', (h) => (h.id = 'lynx2'));
      const { errors } = await validateData(dir, img);
      await restore();
      expect(errors).toContain('heroes/lynx.json: id "lynx2" must match the file name');
    });
  });
});
