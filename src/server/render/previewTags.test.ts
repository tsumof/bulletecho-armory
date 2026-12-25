import { describe, expect, it } from 'vitest';
import html from '../../../index.html?raw';
import { catalog, createCatalog } from '../../lib/data/catalog';
import { formatCollectionPath } from '../../lib/encoding/link';
import { previewFor, withPreview } from './previewTags';
import { short } from '../../test/links';

describe('previewFor', () => {
  it('names the hero, class and faction', () => {
    expect(previewFor(catalog, '/twinkle')).toEqual({
      title: 'Twinkle - Scout · P.Y.R.O.',
      description: 'Pick gun mods and gear, see what the build does, and share it with one link.',
      image: '/img/previews/twinkle.png',
      large: false,
    });
  });

  it("shows a build's own image, large", () => {
    const path = short('/lynx/a4000000');
    const card = previewFor(catalog, path)!;
    expect(card).toMatchObject({ image: `/img/builds${path}.png`, large: true });
    expect(withPreview(html, card, 'https://example.com')).toContain('content="summary_large_image"');
  });

  it("counts a build's private gear by kind, without the kinds it has none of", () => {
    expect(previewFor(catalog, short('/twinkle/c4b3b3a4-p15p15p15c2bc1ap15s12s13s15'))).toMatchObject({
      title: 'Twinkle build - Scout · P.Y.R.O.',
      description: 'Gear: 4 Personal · 2 Common',
    });
    expect(previewFor(catalog, short('/twinkle/00000000-w15p15c15000000000000000000'))?.description).toBe(
      'Gear: 1 Personal · 1 Weaponry · 1 Common',
    );
  });

  it('counts the mods when there is no private gear', () => {
    expect(previewFor(catalog, short('/lynx/a4m10000'))?.description).toBe('Weapon mods: 2/4');
  });

  it('treats squad gear alone, and codes it does not understand, as no build', () => {
    expect(previewFor(catalog, short('/arnie/00000000-000000000000000000s1b000000'))?.title).toMatch(/^Arnie - /);
    expect(previewFor(catalog, '/lynx/nonsense')?.title).toMatch(/^Lynx - /);
  });

  it('names the heroes of a shared collection', () => {
    const codes = { mods: 'a4000000', gear: '0'.repeat(27) };
    const path = (...ids: string[]) => formatCollectionPath(catalog, new Map(ids.map((id) => [id, codes])))!;
    const card = previewFor(catalog, path('lynx', 'arnie'))!;
    expect(card).toMatchObject({
      title: 'Shared collection - 2 builds',
      description: 'Gun mods and gear for Arnie, Lynx.',
    });
    expect(withPreview(html, card, 'https://example.com')).toContain('content="summary_large_image"');
    expect(previewFor(catalog, path('lynx'))?.title).toBe('Shared collection - 1 build');
    expect(previewFor(catalog, '/collection/!')).toBeNull();
  });

  it('has nothing for a path that opens no hero', () => {
    expect(previewFor(catalog, '/')).toBeNull();
    expect(previewFor(catalog, '/nobody')).toBeNull();
    const roster = {
      ...catalog.roster,
      heroes: catalog.roster.heroes.map((h) => ({ ...h, mods: 'partial' as const })),
    };
    expect(previewFor(createCatalog(catalog.config, roster, catalog.gears), '/lynx')).toBeNull();
  });
});

describe('withPreview', () => {
  it("replaces index.html's general tags and nothing else", () => {
    const out = withPreview(html, previewFor(catalog, '/twinkle')!, 'https://example.com');
    expect(out).toContain('<meta property="og:title" content="Twinkle - Scout · P.Y.R.O." />');
    expect(out).toContain('<meta property="og:image" content="https://example.com/img/previews/twinkle.png" />');
    expect(out.match(/<title>/g)).toHaveLength(1);
    expect(out.match(/property="og:title"/g)).toHaveLength(1);
    expect(out).toContain('<div id="app"></div>');
    expect(out).toContain('<meta charset="utf-8" />');
  });

  it('escapes the values', () => {
    const out = withPreview(html, { title: '"<b>&', description: '$&', image: '/x.png' }, 'https://example.com');
    expect(out).toContain('content="&quot;&lt;b>&amp;"');
    expect(out).toContain('content="$&amp;"');
  });
});
