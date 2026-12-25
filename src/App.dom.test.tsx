import { act, fireEvent, render, screen, within } from '@testing-library/preact';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { catalog, createCatalog } from './lib/data/catalog';
import { Armory } from './lib/state/armory';
import { storeBuild } from './lib/storage/savedBuilds';
import { short } from './test/links';

async function show(path: string, armory = new Armory()) {
  history.replaceState(null, '', path);
  const view = render(<App armory={armory} />);
  await act(() => armory.route(path));
  return { armory, ...view };
}

/** Clicks the same element twice, as a double click or tap. */
function doubleClick(el: HTMLElement) {
  fireEvent.click(el);
  fireEvent.click(el);
}

const node = (container: Element, pos: string) => container.querySelector<HTMLElement>(`.node[data-pos="${pos}"]`)!;

describe('Hero Collection', () => {
  it('lists every hero by class and dims heroes without complete data', async () => {
    const roster = {
      ...catalog.roster,
      heroes: catalog.roster.heroes.map((h) => (h.id === 'alice' ? { ...h, mods: 'partial' as const } : h)),
    };
    const { container } = await show('/', new Armory(createCatalog(catalog.config, roster, catalog.gears)));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hero Collection37');
    expect(container.querySelectorAll('.card')).toHaveLength(37);
    const alice = container.querySelector('.card.is-none')!;
    expect(alice.textContent).toContain('Alice');
    expect(alice.textContent).toContain('Incomplete data');
    expect(alice.tagName).toBe('DIV');
    expect(screen.getByRole('link', { name: /^Lynx, Sniper/ }).getAttribute('href')).toBe('/lynx');
  });

  it("shows a saved build's tier and counts on the hero card", async () => {
    storeBuild('lynx', { mods: 'a4b40000', gear: 'c45000000000000000000000000' }, 'immortal');
    await show('/');
    const card = screen.getByRole('link', { name: /^Lynx, Sniper/ });
    expect(card.querySelector('.card-saved')?.textContent).toBe('Immortal2/4 mods · 1/9 gear');
  });

  it('shares the saved builds and shows only those heroes in a shared collection', async () => {
    const { armory } = await show('/');
    const share = () => screen.getByRole('button', { name: 'Copy link to your saved builds' }) as HTMLButtonElement;
    expect(share().disabled).toBe(true);
    await act(async () => {
      await armory.route(short('/lynx/a4b40000-c45000000000000000000000000'));
      armory.save();
      await armory.route('/');
    });
    expect(share().disabled).toBe(false);

    await act(() => armory.navigate(armory.saved.collectionPath()!));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Shared Collection1');
    expect(document.title).toBe('Shared collection · Armory · Bullet Echo');
    const card = screen.getByRole('link', { name: /^Lynx, Sniper/ });
    expect(card.getAttribute('href')).toBe(short('/lynx/a4b40000-c45000000000000000000000000'));
    expect(card.querySelector('.card-saved')?.textContent).toBe('2/4 mods · 1/9 gear');
    expect(screen.queryByRole('link', { name: /^Arnie/ })).toBeNull();
    expect(screen.queryByText('Gear upgrade costs')).toBeNull();

    await act(() => armory.navigate(card.getAttribute('href')!));
    const back = screen.getByRole('link', { name: 'Back to shared collection' });
    await act(async () => void fireEvent.click(back));
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Shared Collection1');
  });

  it('picks a rank in the gear cost table and resets it on a second pick', async () => {
    const { container } = await show('/');
    const step = screen.getByRole('button', { name: 'My piece is Epic' });
    const foot = () => [...container.querySelectorAll('.gcost tfoot th')].map((th) => th.textContent);
    expect(foot()).toEqual(['Spent so far', 'Total to Divine']);
    fireEvent.click(step);
    expect(step.getAttribute('aria-pressed')).toBe('true');
    expect(foot()).toEqual(['Spent to reach Epic', 'Needed from Epic to Divine']);
    expect(container.querySelectorAll('.gcost tr.is-spent')).toHaveLength(2);
    fireEvent.click(step);
    expect(foot()).toEqual(['Spent so far', 'Total to Divine']);
  });
});

describe('Hero page: mods', () => {
  it('equips a mod on a double click, lights its path and writes the link', async () => {
    const { container } = await show('/lynx');
    doubleClick(node(container, 'b3'));
    expect(location.pathname).toBe(short('/lynx/b3000000'));
    expect(node(container, 'b3').classList.contains('is-eq')).toBe(true);
    expect(node(container, 'b1').classList.contains('is-lit')).toBe(true);
    expect(node(container, 'b4').classList.contains('is-lit')).toBe(false);
    expect(node(container, 'b3').querySelector('.check')).not.toBeNull();
    doubleClick(node(container, 'b3'));
    expect(location.pathname).toBe('/lynx');
  });

  it('selects with Enter and equips with the button', async () => {
    const { container } = await show('/lynx');
    fireEvent.keyDown(node(container, 'a4'), { key: 'Enter' });
    expect(screen.getByText('Slateburn IV')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Equip' }));
    expect(location.pathname).toBe(short('/lynx/a4000000'));
    fireEvent.click(screen.getByRole('button', { name: 'Remove' }));
    expect(location.pathname).toBe('/lynx');
  });

  it('opens another category from the overview', async () => {
    await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: /Grips/ }));
    expect(screen.getByRole('group', { name: 'Grips mod tree' })).toBeTruthy();
  });

  it('totals the Coils in the Coil costs dialog', async () => {
    await show(short('/lynx/a4m10000'));
    fireEvent.click(screen.getByRole('button', { name: 'Coil costs' }));
    const dialog = document.querySelector('dialog#costs')!;
    expect(within(dialog as HTMLElement).getByText(/Coils to unlock this build/).textContent).toBe(
      'Coils to unlock this build · 17 mods',
    );
    expect(dialog.querySelector('.total .big')?.textContent).toBe('2,700');
    expect(dialog.textContent).toContain('Unlocking every mod of the weapon costs 10,600 Coils.');
    fireEvent.click(within(dialog as HTMLElement).getByRole('button', { name: 'Close' }));
    expect(dialog.querySelector('.total')).toBeNull();
  });
});

describe('Hero page: gear', () => {
  it('opens a slot, picks ranks with the arrow keys and changes a worn piece at once', async () => {
    const { container } = await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Head: empty' }));
    const ranks = screen.getByRole('radiogroup', { name: 'Tactical Optics rank' });
    const squares = within(ranks).getAllByRole('radio');
    expect(squares).toHaveLength(11);
    fireEvent.click(squares[3]);
    expect(squares[3].getAttribute('aria-checked')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Equip' }));
    expect(location.pathname).toBe(short('/lynx/00000000-c44000000000000000000000000'));
    fireEvent.keyDown(squares[3], { key: 'ArrowRight' });
    expect(document.activeElement).toBe(squares[4]);
    expect(location.pathname).toBe(short('/lynx/00000000-c45000000000000000000000000'));
    fireEvent.keyDown(squares[4], { key: 'End' });
    expect(location.pathname).toBe(short('/lynx/00000000-c4b000000000000000000000000'));
    expect(container.querySelector('.gslot.is-on.r-divine')).not.toBeNull();
  });

  it('equips and removes a piece with a double click', async () => {
    await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Arm: empty' }));
    const gloves = screen.getByRole('button', { name: /Tactical Gloves/ });
    doubleClick(gloves);
    expect(location.pathname).toBe(short('/lynx/00000000-000000c41000000000000000000'));
    doubleClick(gloves);
    expect(location.pathname).toBe('/lynx');
  });

  it('equips a piece at a rank with a double click on its square, and never removes it', async () => {
    await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Head: empty' }));
    const squares = within(screen.getByRole('radiogroup', { name: 'Tactical Optics rank' })).getAllByRole('radio');
    fireEvent.click(squares[2]);
    fireEvent.click(squares[3]);
    expect(location.pathname).toBe('/lynx');
    doubleClick(squares[4]);
    expect(location.pathname).toBe(short('/lynx/00000000-c45000000000000000000000000'));
    doubleClick(squares[4]);
    expect(location.pathname).toBe(short('/lynx/00000000-c45000000000000000000000000'));
  });

  it('does not equip a piece when a key picks the same rank twice', async () => {
    await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Head: empty' }));
    const squares = within(screen.getByRole('radiogroup', { name: 'Tactical Optics rank' })).getAllByRole('radio');
    fireEvent.keyDown(squares[0], { key: 'End' });
    fireEvent.keyDown(squares[10], { key: 'End' });
    expect(squares[10].getAttribute('aria-checked')).toBe('true');
    expect(location.pathname).toBe('/lynx');
  });
});

describe('Hero page: ranks of a piece that is not worn', () => {
  const chosen = () => {
    const squares = within(screen.getByRole('radiogroup', { name: 'Tactical Optics rank' })).getAllByRole('radio');
    return { squares, at: squares.findIndex((s) => s.getAttribute('aria-checked') === 'true') };
  };

  it('follows every click on its rank squares', async () => {
    const { container } = await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Head: empty' }));
    for (const i of [3, 5, 7]) {
      fireEvent.click(chosen().squares[i]);
      expect(chosen().at).toBe(i);
    }
    expect(container.querySelector('.rk-banner.r-celestial')).not.toBeNull();
  });

  it('follows a click on the rank last clicked for another piece', async () => {
    localStorage.setItem('armory.gearRanks', JSON.stringify({ v: 1, ranks: { tacticalOptics: 'rare' } }));
    await show('/lynx');
    fireEvent.click(screen.getByRole('button', { name: 'Head: empty' }));
    const other = screen
      .getAllByRole('radiogroup')
      .find((g) => g.getAttribute('aria-label') !== 'Tactical Optics rank')!;
    fireEvent.click(within(other).getAllByRole('radio')[2]);
    fireEvent.click(screen.getByRole('button', { name: /^Tactical Optics/ }));
    expect(chosen().at).toBe(1);
    fireEvent.click(chosen().squares[2]);
    expect(chosen().at).toBe(2);
  });
});

describe('Hero page: header', () => {
  it('resets the build and puts it back with Undo', async () => {
    await show(short('/lynx/a4000000'));
    fireEvent.click(screen.getByRole('button', { name: 'Reset build' }));
    expect(location.pathname).toBe('/lynx');
    expect(screen.getByRole('status').textContent).toContain('Build cleared.');
    expect((screen.getByRole('button', { name: 'Reset build' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }));
    expect(location.pathname).toBe(short('/lynx/a4000000'));
  });

  it('saves the build and marks the button', async () => {
    await show(short('/lynx/a4000000'));
    const save = screen.getByRole('button', { name: 'Save build' });
    expect(save.classList.contains('is-saved')).toBe(false);
    fireEvent.click(save);
    expect(save.classList.contains('is-saved')).toBe(true);
    expect(screen.getByRole('tooltip').textContent).toContain('This build is saved in this browser');
  });

  it('disables Save with nothing equipped and nothing saved', async () => {
    await show('/lynx');
    expect((screen.getByRole('button', { name: 'Save build' }) as HTMLButtonElement).disabled).toBe(true);
  });
});

describe('Gear and mods combined', () => {
  it('starts on the hero screen view with the base values and keeps the chosen view', async () => {
    const { container } = await show('/arnie');
    expect(screen.getByRole('tab', { name: 'Hero screen' }).getAttribute('aria-selected')).toBe('true');
    expect(container.querySelector('.gs-head')?.textContent).toBe('Shotgun');
    fireEvent.click(screen.getByRole('tab', { name: 'Immortal' }));
    expect(container.querySelector('.gs-tier')?.textContent).toBe('Immortal');
    fireEvent.click(screen.getByRole('tab', { name: 'Changes' }));
    expect(localStorage.getItem('armory.combinedView')).toBe('changes');
    expect(screen.getByText(/Nothing equipped yet/)).toBeTruthy();
  });

  it('shows the base value small before a changed value on the hero screen', async () => {
    const { container } = await show(short('/arnie/00000000-000000000000000000000000s1b'));
    fireEvent.click(screen.getByRole('tab', { name: 'Immortal' }));
    const damage = [...container.querySelectorAll('.gs-ov')].find((el) => el.textContent?.startsWith('Damage'))!;
    expect(damage.querySelector('.gs-was')?.textContent).toBe('262');
    expect(damage.querySelector('b')?.textContent).toBe('288');
  });

  it('shows each gear part and no Total when a stat has fixed and percentage changes', async () => {
    const { container } = await show(short('/kwon/00000000-000000c1b000p1b000000000000'));
    fireEvent.click(screen.getByRole('tab', { name: 'Changes' }));
    const row = [...container.querySelectorAll('.ctable tbody tr')].find((tr) =>
      tr.textContent?.startsWith('Weapon Armor Penetration'),
    )!;
    const cells = [...row.querySelectorAll('td')].map((td) => td.textContent);
    expect(cells.slice(1, 4)).toEqual(['—', '+18% · +10', '—']);
    expect(row.querySelectorAll('td')[3].getAttribute('title')).toBe('Different units, not added');
    expect(container.textContent).toContain('where the units differ, Total shows —');
  });

  it('lists the sets with bonuses reached', async () => {
    const { container } = await show(short('/arnie/00000000-000000000000000000s1bs1bs1b'));
    expect(container.querySelector('.setrow')?.textContent).toBe('3/3 Rapture in Battle Set');
  });
});

describe('navigation', () => {
  it('opens a hero and goes back without a reload, with a history entry each', async () => {
    const { armory } = await show('/');
    const before = history.length;
    await act(async () => {
      fireEvent.click(screen.getByRole('link', { name: /^Lynx, Sniper/ }));
      await vi.waitFor(() => expect(armory.heroId.value).toBe('lynx'));
    });
    expect(location.pathname).toBe('/lynx');
    await act(async () => void fireEvent.click(screen.getByRole('link', { name: 'Back to hero collection' })));
    expect(location.pathname).toBe('/');
    expect(armory.page.value).toBe('collection');
    expect(history.length).toBe(before + 2);
  });

  it('leaves a click with a modifier key to the browser', async () => {
    const { armory } = await show('/');
    const navigate = vi.spyOn(armory, 'navigate');
    // jsdom can't open the link; the page only has to keep out of the way.
    document.addEventListener('click', (e) => e.preventDefault(), { once: true });
    fireEvent.click(screen.getByRole('link', { name: /^Lynx, Sniper/ }), { metaKey: true });
    expect(navigate).not.toHaveBeenCalled();
  });
});

describe('page', () => {
  it('names the open hero in the title and scrolls on navigation', async () => {
    const { armory } = await show('/lynx');
    expect(document.title).toBe('Lynx · Armory · Bullet Echo');
    vi.mocked(window.scrollTo).mockClear();
    await act(() => armory.route('/'));
    expect(document.title).toBe('Armory · Bullet Echo');
    expect(window.scrollTo).toHaveBeenCalledOnce();
  });

  it('says so when a hero file cannot be loaded', async () => {
    const roster = {
      ...catalog.roster,
      heroes: [...catalog.roster.heroes, { ...catalog.roster.heroes[0], id: 'ghosthero', name: 'Nofile' }],
    };
    await show('/ghosthero', new Armory(createCatalog(catalog.config, roster, catalog.gears)));
    expect(screen.getByText('Could not load the data')).toBeTruthy();
    expect(screen.getByText(/ghosthero\.json/)).toBeTruthy();
  });
});
