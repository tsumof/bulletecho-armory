import { describe, expect, it } from 'vitest';
import { saveKey, storeBuild } from '../storage/savedBuilds';
import { Armory } from './armory';
import { toast } from './toast';
import { short } from '../../test/links';

const open = async (path: string) => {
  const a = new Armory();
  history.replaceState(null, '', path);
  await a.route(path);
  return a;
};

describe('routing', () => {
  it('shows the Hero Collection on /', async () => {
    const a = await open('/');
    expect(a.page.value).toBe('collection');
    expect(a.heroId.value).toBeNull();
  });

  it('shows the Hero Collection with a notice for a link in another format', async () => {
    const a = await open('/#x/foo');
    expect(a.page.value).toBe('collection');
    expect(toast.message.value).toBe('This link was not understood, so the hero collection is shown.');
    expect(location.pathname + location.hash).toBe('/');
  });

  it('shows the Hero Collection with a notice for an unknown hero', async () => {
    const a = await open('/nobody');
    expect(a.page.value).toBe('collection');
    expect(toast.message.value).toBe('Unknown hero "nobody".');
  });

  it('opens a hero with the build from the link', async () => {
    const a = await open(short('/lynx/a4000000-c45000c4b000000000000000000'));
    expect(a.page.value).toBe('hero');
    expect(a.hero.value?.name).toBe('Lynx');
    expect(a.build.value.muzzles).toBe('a4');
    expect(a.gear.value.head).toEqual({ piece: 'tacticalOptics', rank: 'mythic' });
    // The picker opens on the first equipped mod category, with its mod selected.
    expect(a.pickKind.value).toBe('mod');
    expect(a.category.value).toBe('muzzles');
    expect(a.selected.value).toBe('a4');
    expect(location.pathname).toBe(short('/lynx/a4000000-c45000c4b000000000000000000'));
  });

  it('opens the gear picker when the link holds only gear', async () => {
    const a = await open(short('/arnie/00000000-000000000000000000s1b000000'));
    expect(a.pickKind.value).toBe('gear');
    expect(a.gearSlot.value).toBe('injector');
    expect(a.gearSel.value).toBe('arniePrototypeHInjector');
  });

  it('leaves invalid slots empty with a notice', async () => {
    const a = await open('/#a/lynx-zza40000');
    expect(a.build.value).toMatchObject({ muzzles: null, sights: 'a4' });
    expect(toast.message.value).toBe('Part of this link was not understood, so those slots were left empty.');
    expect(location.pathname).toBe(short('/lynx/00a40000'));
  });

  it('ignores extra parts with a notice', async () => {
    const a = await open(`${short('/lynx/a4000000')}/x`);
    expect(a.build.value.muzzles).toBe('a4');
    expect(toast.message.value).toBe('Part of this link was not understood, so those slots were left empty.');
  });
});

describe('old links', () => {
  it('opens a build from the hash and rewrites the URL', async () => {
    const a = await open('/#a/lynx-a4000000-c45000c4b000000000000000000');
    expect(a.build.value.muzzles).toBe('a4');
    expect(a.gear.value.arm).toEqual({ piece: 'tacticalGloves', rank: 'divine' });
    expect(location.pathname + location.hash).toBe(short('/lynx/a4000000-c45000c4b000000000000000000'));
  });
});

describe('mod actions', () => {
  it('equips on a double click and removes on the next one', async () => {
    const a = await open('/lynx');
    a.selectNode('b2');
    expect(a.selected.value).toBe('b2');
    expect(a.build.value.muzzles).toBeNull();
    a.selectNode('b2');
    expect(a.build.value.muzzles).toBe('b2');
    expect(location.pathname).toBe(short('/lynx/b2000000'));
    a.selectNode('b2');
    a.selectNode('b2');
    expect(a.build.value.muzzles).toBeNull();
    expect(location.pathname).toBe('/lynx');
  });

  it('equips and removes the selected mod with the buttons', async () => {
    const a = await open('/lynx');
    a.openCategory('grips');
    a.selectNode('m1', true);
    a.equipSelected();
    expect(a.build.value.grips).toBe('m1');
    expect(location.pathname).toBe(short('/lynx/000000m1'));
    a.removeMod();
    expect(a.build.value.grips).toBeNull();
  });
});

describe('gear actions', () => {
  it('equips a piece at its pick rank and changes a worn piece rank at once', async () => {
    const a = await open('/lynx');
    a.openSlot('head');
    a.pickPieceRank('tacticalOptics', 'epic');
    expect(a.shownRank.value).toBe('epic');
    a.equipPiece();
    expect(a.gear.value.head).toEqual({ piece: 'tacticalOptics', rank: 'epic' });
    expect(location.pathname).toBe(short('/lynx/00000000-c43000000000000000000000000'));
    a.pickPieceRank('tacticalOptics', 'divine');
    expect(a.gear.value.head?.rank).toBe('divine');
    expect(location.pathname).toBe(short('/lynx/00000000-c4b000000000000000000000000'));
    a.removePiece();
    expect(a.gear.value.head).toBeNull();
  });

  it('remembers a clicked rank for the same piece on another hero', async () => {
    const lynx = await open('/lynx');
    lynx.openSlot('head');
    lynx.pickPieceRank('tacticalOptics', 'immortal');
    const kwon = await open('/kwon');
    kwon.openSlot('head');
    kwon.selectPiece('tacticalOptics');
    kwon.selectPiece('tacticalOptics');
    expect(kwon.gear.value.head).toEqual({ piece: 'tacticalOptics', rank: 'immortal' });
  });
});

describe('reset, save and restore', () => {
  it('clears the build and puts it back with Undo', async () => {
    const a = await open(short('/lynx/a4000000-c45000000000000000000000000'));
    a.reset();
    expect(a.isEmpty.value).toBe(true);
    expect(location.pathname).toBe('/lynx');
    expect(toast.action.value?.label).toBe('Undo');
    toast.runAction();
    expect(a.build.value.muzzles).toBe('a4');
    expect(a.gear.value.head?.piece).toBe('tacticalOptics');
    expect(location.pathname).toBe(short('/lynx/a4000000-c45000000000000000000000000'));
  });

  it('saves a build, restores it from a hero-only link, and removes it when saved empty', async () => {
    const a = await open(short('/lynx/a4000000'));
    expect(a.isSaved).toBe(false);
    a.save();
    expect(a.isSaved).toBe(true);
    expect(JSON.parse(localStorage.getItem(saveKey('lynx'))!)).toMatchObject({
      v: 'a',
      mods: 'a4000000',
      tier: 'divine',
    });

    const b = await open('/lynx');
    expect(b.build.value.muzzles).toBe('a4');
    expect(toast.message.value).toBe('Saved build for Lynx restored.');
    expect(location.pathname).toBe(short('/lynx/a4000000'));

    b.reset();
    b.save();
    expect(localStorage.getItem(saveKey('lynx'))).toBeNull();
    expect(toast.message.value).toBe('Saved build for Lynx removed.');
  });

  it('opens a link with a build without touching the save', async () => {
    const a = await open(short('/lynx/a4000000'));
    a.save();
    const b = await open(short('/lynx/b4000000'));
    expect(b.build.value.muzzles).toBe('b4');
    expect(b.isSaved).toBe(false);
    expect(b.hasSaved).toBe(true);
  });

  it('falls back to a selectable link when the clipboard is unavailable', async () => {
    const a = await open(short('/lynx/a4000000'));
    await a.copyLink();
    expect(toast.message.value).toBe('Copy this link:');
    expect(toast.url.value).toBe(location.href);
  });
});

describe('shared collection', () => {
  const save = async (path: string) => (await open(short(path))).save();

  it('shares every saved build, and opens without touching the saves', async () => {
    await save('/lynx/a4000000-c45000000000000000000000000');
    await save('/arnie/b400m100');
    const path = (await open('/')).saved.collectionPath()!;
    localStorage.clear();
    await save('/lynx/b2000000');

    const a = await open(path);
    expect(a.page.value).toBe('collection');
    expect([...a.shared.value!.builds.keys()]).toEqual(['arnie', 'lynx']);
    expect(a.shared.value!.builds.get('lynx')).toEqual({ mods: 'a4000000', gear: 'c45000000000000000000000000' });
    expect(a.saved.get('lynx')?.mods).toBe('b2000000');
    expect(a.saved.get('arnie')).toBeNull();

    await a.navigate(short('/lynx/a4000000-c45000000000000000000000000'));
    expect(a.build.value.muzzles).toBe('a4');
    expect(a.shared.value?.path).toBe(path); // the way back
    await a.navigate('/');
    expect(a.shared.value).toBeNull();
  });

  it('copies the link', async () => {
    await save('/lynx/a4000000');
    const a = await open('/');
    await a.copyCollectionLink();
    expect(toast.url.value).toBe(location.origin + a.saved.collectionPath());
  });

  it('has no link without a saved build, and leaves out saves that match nothing', async () => {
    const a = await open('/');
    expect(a.saved.collectionPath()).toBeNull();
    storeBuild('lynx', { mods: 'zz000000', gear: '' }, null);
    expect(a.saved.collectionPath()).toBeNull();
  });

  it('shows the Hero Collection with a notice for a code it does not understand', async () => {
    for (const path of ['/collection', '/collection/no-code']) {
      const a = await open(path);
      expect(a.page.value).toBe('collection');
      expect(a.shared.value).toBeNull();
      expect(toast.message.value).toBe('This link was not understood, so the hero collection is shown.');
      expect(location.pathname).toBe('/');
    }
  });
});

describe('panels', () => {
  it('keeps the combined view and the base tier pick', async () => {
    const a = await open('/arnie');
    expect(a.baseTierId.value).toBe('divine');
    a.setTier('immortal');
    expect(a.baseTierId.value).toBe('immortal');
    a.setCombinedView('changes');
    expect(localStorage.getItem('armory.combinedView')).toBe('changes');
    expect(new Armory().combinedView.value).toBe('changes');
  });

  it('toggles the picked rank in the gear cost table', () => {
    const a = new Armory();
    a.pickCostRank(3);
    expect(a.costRank.value).toBe(3);
    a.pickCostRank(3);
    expect(a.costRank.value).toBeNull();
  });
});
