import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { formatCollectionPath, formatPath, openCollection, parseLink } from './link';

const none = { slug: '', buildStr: '', gearStr: '', shared: '', ignored: false, unknown: false };

describe('parseLink', () => {
  const full = { ...none, slug: 'lynx', buildStr: 'a4000000', gearStr: 'c45000c4b000000000000000000' };
  const path = formatPath('lynx', { mods: full.buildStr, gear: full.gearStr });

  it('reads / as the Hero Collection', () => {
    expect(parseLink('/')).toEqual(none);
    expect(parseLink('/#')).toEqual(none);
  });

  it('reads the hero and the packed build', () => {
    expect(parseLink('/lynx')).toEqual({ ...none, slug: 'lynx' });
    expect(parseLink(path)).toEqual(full);
  });

  it('allows a hero in any case and a trailing slash, and ignores a hash after a hero', () => {
    expect(parseLink(`${path.replace('lynx', 'Lynx')}/#top`)).toEqual(full);
  });

  it('flags extra parts and a build it does not understand', () => {
    expect(parseLink(`${path}/more`)).toEqual({ ...full, ignored: true });
    expect(parseLink('/lynx/a4000000-000')).toEqual({ ...none, slug: 'lynx', ignored: true });
  });

  it('flags a link that cannot be decoded', () => {
    expect(parseLink('/%E0%A4%A')).toEqual({ ...none, unknown: true });
  });

  it('reads old links, which had everything in the hash', () => {
    expect(parseLink('/#a/lynx')).toEqual({ ...none, slug: 'lynx' });
    expect(parseLink('/#A/Lynx-a4000000-c45000c4b000000000000000000')).toEqual(full);
    expect(parseLink('/#a/lynx-a4000000-000-more')).toMatchObject({ slug: 'lynx', ignored: true });
  });

  it('flags a hash that is not an old link', () => {
    expect(parseLink('/#x/foo')).toEqual({ ...none, unknown: true });
    expect(parseLink('/#a/%E0%A4%A')).toEqual({ ...none, unknown: true });
  });

  it('reads a shared collection, keeping the case of its code', () => {
    expect(parseLink('/Collection/aBc')).toEqual({ ...none, shared: 'aBc' });
    expect(parseLink('/collection')).toEqual({ ...none, unknown: true });
    expect(parseLink('/collection/aBc/more')).toEqual({ ...none, unknown: true });
  });
});

describe('formatPath', () => {
  it('leaves out an empty build', () => {
    expect(formatPath('lynx', { mods: '00000000', gear: '0'.repeat(27) })).toBe('/lynx');
  });
});

describe('shared collection', () => {
  it('opens the same builds, in the order of the roster', () => {
    const builds = new Map([
      ['lynx', { mods: 'a4000000', gear: 'c45000c4b000000000000000000' }],
      ['arnie', { mods: '00000000', gear: '000000000000000000s1b000000' }],
    ]);
    const { shared } = parseLink(formatCollectionPath(catalog, builds)!);
    expect([...openCollection(catalog, shared)!]).toEqual([...builds].reverse());
  });

  it('has no link without builds', () => {
    expect(formatCollectionPath(catalog, new Map())).toBeNull();
  });
});
