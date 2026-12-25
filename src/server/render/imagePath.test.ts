import { describe, expect, it } from 'vitest';
import { catalog } from '../../lib/data/catalog';
import { short } from '../../test/links';
import { buildImagePath, parseImagePath } from './imagePath';

describe('image path', () => {
  it('is the same for builds that differ only in squad gear', () => {
    const path = `/img/builds${short('/arnie/a4000000-c45000000000000000000000000')}.png`;
    expect(buildImagePath(catalog, short('/arnie/a4000000-c45000000000000000000000000'))).toBe(path);
    expect(buildImagePath(catalog, short('/arnie/a4000000-c45000000000000000s1b000000'))).toBe(path);
  });

  it('is null when there is nothing to draw', () => {
    expect(buildImagePath(catalog, '/arnie')).toBeNull();
    expect(buildImagePath(catalog, short('/arnie/00000000-000000000000000000s1b000000'))).toBeNull();
    expect(buildImagePath(catalog, short('/nobody/a4000000'))).toBeNull();
  });

  it('is read back to the same build', () => {
    expect(parseImagePath(catalog, `/img/builds${short('/lynx/a4000000')}.png`)).toMatchObject({
      hero: { id: 'lynx' },
      build: { muzzles: 'a4', sights: null },
    });
    expect(parseImagePath(catalog, '/img/builds/lynx.png')).toBeNull();
    expect(parseImagePath(catalog, short('/lynx/a4000000'))).toBeNull();
  });
});
