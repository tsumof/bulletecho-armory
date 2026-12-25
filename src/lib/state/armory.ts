// The app's state: which page is shown, the hero's build and what the pickers have selected. Each field is a
// Preact signal: a component that reads `.value` while rendering re-renders when it changes. Views read the
// state and call its actions; every action that changes the build rewrites the share link in the URL.
import { batch, computed, signal } from '@preact/signals';
import { catalog as defaultCatalog, type Catalog } from '../data/catalog';
import { loadHero } from '../data/heroes';
import type { CategoryId, Hero, RankId, SlotId } from '../data/types';
import { CATS, RANKS, SLOTS, type Position } from '../domain/constants';
import { emptyGearBuild, hasGear, piecesFor, type Equipped, type GearBuild } from '../domain/gear';
import { emptyModBuild, hasMods, isComplete, modUnits, statDirections, type ModBuild } from '../domain/mods';
import { availableTiers, baseTierId, type BuildCtx } from '../domain/results';
import { buildParts, parseBuild, parseGear, type BuildCodes } from '../encoding/codes';
import { formatPath, openCollection, parseLink } from '../encoding/link';
import { GearRankMemory } from '../storage/gearRanks';
import { loadCombinedView, storeCombinedView, type CombinedView } from '../storage/prefs';
import { createDoubleTap } from '../utils/doubleTap';
import { SavedBuilds } from './saved';
import { toast } from './toast';

export type Page = 'loading' | 'collection' | 'hero' | 'error';
export type PickKind = 'mod' | 'gear';
export type { CombinedView };

/** Someone's collection, opened from a link. It is only shown: the visitor's saved builds stay as they are. */
export interface SharedCollection {
  path: string;
  /** The shared builds by hero id. */
  builds: ReadonlyMap<string, BuildCodes>;
}

export class Armory {
  readonly catalog: Catalog;
  readonly saved: SavedBuilds;

  readonly page = signal<Page>('loading');
  readonly error = signal<string | null>(null);
  /** Where the page should be scrolled to. Every navigation sets a new object, and App scrolls once it has rendered. */
  readonly scroll = signal<{ top: number }>({ top: 0 });

  /** The shared collection being looked at, also while one of its heroes is open; null in the visitor's own. */
  readonly shared = signal<SharedCollection | null>(null);

  /** The open hero; null on the Hero Collection. */
  readonly hero = signal<Hero | null>(null);
  /** The equipped mods and gear. Replaced on every change, never edited in place. */
  readonly build = signal<ModBuild>(emptyModBuild());
  readonly gear = signal<GearBuild>(emptyGearBuild());

  /** The picker panel: a mod category or a gear slot. */
  readonly pickKind = signal<PickKind>('mod');
  readonly category = signal<CategoryId>('muzzles');
  /** The mod selected in the tree. */
  readonly selected = signal<Position | null>(null);
  readonly gearSlot = signal<SlotId>('head');
  /** The piece selected in the gear picker. */
  readonly gearSel = signal<string | null>(null);
  /** The last rank clicked on this hero; pieces never clicked open at it. */
  readonly gearRank = signal<RankId>(RANKS[0].id);

  /** The picked base tier (Divine or Immortal); null for the hero's default. */
  readonly tierPick = signal<RankId | null>(null);
  readonly combinedView = signal<CombinedView>(loadCombinedView());
  readonly costsOpen = signal(false);
  /** The rank picked in the gear upgrade cost table, as a step index. */
  readonly costRank = signal<number | null>(null);

  readonly #ranks: GearRankMemory;
  #routeSeq = 0;
  #collectionScroll = 0;
  readonly #nodeTap = createDoubleTap();
  readonly #pieceTap = createDoubleTap();

  // ---------- derived ----------
  readonly heroId = computed(() => this.hero.value?.id ?? null);
  readonly dirs = computed(() => (this.hero.value ? statDirections(this.hero.value) : {}));
  readonly units = computed(() => (this.hero.value ? modUnits(this.hero.value) : {}));
  readonly tiers = computed(() => (this.hero.value ? availableTiers(this.hero.value) : []));
  readonly baseTierId = computed(() => (this.hero.value ? baseTierId(this.hero.value, this.tierPick.value) : null));
  readonly isEmpty = computed(() => !hasMods(this.build.value) && !hasGear(this.gear.value));
  /** Everything the results are worked out from; null on the Hero Collection. */
  readonly ctx = computed<BuildCtx | null>(() =>
    this.hero.value
      ? {
          catalog: this.catalog,
          hero: this.hero.value,
          build: this.build.value,
          gear: this.gear.value,
          tierPick: this.tierPick.value,
        }
      : null,
  );
  /** The build's mods and gear parts as codes. */
  readonly parts = computed(() => buildParts(this.catalog, this.build.value, this.gear.value));
  /** The rank the selected piece is shown at: its equipped rank, else its pick rank. */
  readonly shownRank = computed<RankId>(() => {
    const eq = this.gear.value[this.gearSlot.value];
    const sel = this.gearSel.value;
    if (eq && eq.piece === sel) return eq.rank;
    return sel ? this.pickRank(sel) : this.gearRank.value;
  });

  constructor(catalog: Catalog = defaultCatalog) {
    this.catalog = catalog;
    this.saved = new SavedBuilds(catalog);
    this.#ranks = new GearRankMemory((id) => !!catalog.pieceById[id]);
  }

  get hasSaved(): boolean {
    return !!this.heroId.value && !!this.saved.get(this.heroId.value);
  }

  /** True when the build shown is the one saved for this hero. */
  get isSaved(): boolean {
    const e = this.heroId.value ? this.saved.get(this.heroId.value) : null;
    return !!e && e.mods === this.parts.value.mods && e.gear === this.parts.value.gear;
  }

  piecesFor(slot: SlotId) {
    const hero = this.hero.value;
    return hero ? piecesFor(this.catalog, slot, hero.id, hero.class) : [];
  }

  /** The rank a piece is picked or equipped at when it isn't worn: the rank last clicked for it on any hero, else on this hero. */
  pickRank(id: string): RankId {
    return this.#ranks.get(id) || this.gearRank.value;
  }

  // ---------- routing ----------
  /** Writes the build into the URL without adding a history entry. */
  #writeUrl(): void {
    if (this.heroId.value) {
      history.replaceState(null, '', formatPath(this.heroId.value, this.parts.value) + location.search);
    }
  }

  #clearUrl(): void {
    history.replaceState(null, '', `/${location.search}`);
  }

  #showCollection(shared: SharedCollection | null = null): void {
    // The scroll position belongs to the collection a hero was opened from.
    if (shared?.path !== this.shared.value?.path) this.#collectionScroll = 0;
    batch(() => {
      this.shared.value = shared;
      this.hero.value = null;
      this.page.value = 'collection';
      this.scroll.value = { top: this.#collectionScroll };
    });
  }

  /** Opens another page of the app, with its own history entry. */
  navigate(path: string): Promise<void> {
    history.pushState(null, '', path);
    return this.route();
  }

  /** Opens the page the link names: the Hero Collection, or a hero with the build from the link or its save. */
  async route(link: string = location.pathname + location.hash): Promise<void> {
    const seq = ++this.#routeSeq;
    this.costsOpen.value = false;
    const { slug, buildStr, gearStr, shared, ignored, unknown } = parseLink(link);
    if (!slug) {
      const builds = shared ? openCollection(this.catalog, shared) : null;
      if (builds) {
        this.#showCollection({ path: link, builds });
        return;
      }
      if (unknown || shared) {
        toast.show('This link was not understood, so the hero collection is shown.');
        this.#clearUrl();
      }
      this.#showCollection();
      return;
    }
    const entry = this.catalog.heroById.get(slug);
    if (!entry || !isComplete(entry)) {
      toast.show(entry ? `The gun mod data for ${entry.name} is not complete yet.` : `Unknown hero "${slug}".`);
      this.#clearUrl();
      this.#showCollection();
      return;
    }
    if (!this.hero.value) this.#collectionScroll = window.scrollY;
    let hero: Hero;
    try {
      hero = await loadHero(entry.id);
    } catch (e) {
      if (seq !== this.#routeSeq) return;
      batch(() => {
        this.error.value = e instanceof Error ? e.message : String(e);
        this.page.value = 'error';
      });
      return;
    }
    if (seq !== this.#routeSeq) return;
    // A link that names only the hero (the collection's links, or a typed /<hero>) opens the build saved for it.
    // The URL then shows the restored build, so Reset still starts from scratch.
    const saved = !buildStr && !gearStr && !ignored ? this.saved.get(entry.id) : null;
    const { build, bad } = parseBuild(saved ? saved.mods : buildStr);
    const { gear, bad: badGear } = parseGear(this.catalog, entry.id, hero.class, saved ? saved.gear : gearStr);
    const category = CATS.find((c) => build[c]) || 'muzzles';
    const gearSlot = (SLOTS.find((s) => gear[s.id]) || SLOTS[0]).id;
    batch(() => {
      // A new hero opens the mod picker, or the gear picker when the link holds only gear.
      if (this.heroId.value !== entry.id) {
        this.pickKind.value = hasGear(gear) && !hasMods(build) ? 'gear' : 'mod';
        this.gearRank.value = RANKS[0].id;
        this.tierPick.value = null;
      }
      this.hero.value = hero;
      this.build.value = build;
      this.gear.value = gear;
      this.category.value = category;
      this.selected.value = build[category];
      this.gearSlot.value = gearSlot;
      this.gearSel.value = gear[gearSlot]?.piece ?? null;
      this.page.value = 'hero';
      this.scroll.value = { top: 0 };
    });
    if (saved) {
      toast.show(
        bad || badGear
          ? `Saved build for ${hero.name} restored; part of it no longer matches the data, so those slots were left empty.`
          : `Saved build for ${hero.name} restored.`,
      );
    } else if (bad || badGear || ignored) {
      toast.show('Part of this link was not understood, so those slots were left empty.');
    }
    this.#writeUrl();
  }

  // ---------- mod actions ----------
  #setMod(pos: Position | null): void {
    this.build.value = { ...this.build.value, [this.category.value]: pos };
    this.#writeUrl();
  }

  /** Selects a mod in the tree; a double click or tap equips it, or removes it when it is equipped. */
  selectNode(pos: Position, keyboard = false): void {
    const isDouble = this.#nodeTap(pos, { keyboard });
    batch(() => {
      this.selected.value = pos;
      if (isDouble) this.#setMod(this.build.value[this.category.value] === pos ? null : pos);
    });
  }

  openCategory(cat: CategoryId): void {
    batch(() => {
      this.pickKind.value = 'mod';
      this.category.value = cat;
      this.selected.value = this.build.value[cat];
    });
  }

  equipSelected(): void {
    this.#setMod(this.selected.value);
  }

  removeMod(): void {
    this.#setMod(null);
  }

  // ---------- gear actions ----------
  #setGear(eq: Equipped | null): void {
    this.gear.value = { ...this.gear.value, [this.gearSlot.value]: eq };
    this.#writeUrl();
  }

  openSlot(slot: SlotId): void {
    batch(() => {
      this.pickKind.value = 'gear';
      this.gearSlot.value = slot;
      this.gearSel.value = this.gear.value[slot]?.piece ?? null;
    });
  }

  /** Selects a piece; a double click or tap equips it, or removes it when it is worn. */
  selectPiece(id: string): void {
    const isDouble = this.#pieceTap(id);
    batch(() => {
      this.gearSel.value = id;
      if (!isDouble) return;
      const worn = this.gear.value[this.gearSlot.value]?.piece === id;
      this.#setGear(worn ? null : { piece: id, rank: this.pickRank(id) });
    });
  }

  /**
   * A click on a rank square: selects the piece at that rank and remembers it; a worn piece changes rank at once.
   * A double click or tap equips the piece at that rank. It never removes a worn one.
   */
  pickPieceRank(id: string, rank: RankId, keyboard = false): void {
    const isDouble = this.#pieceTap(`${id}:${rank}`, { keyboard });
    batch(() => {
      this.gearSel.value = id;
      this.gearRank.value = rank;
      this.#ranks.remember(id, rank);
      if (isDouble || this.gear.value[this.gearSlot.value]?.piece === id) this.#setGear({ piece: id, rank });
    });
  }

  equipPiece(): void {
    if (this.gearSel.value) this.#setGear({ piece: this.gearSel.value, rank: this.shownRank.value });
  }

  removePiece(): void {
    this.#setGear(null);
  }

  // ---------- build actions ----------
  /** Shows a whole build, with what is equipped in the open category and slot selected. */
  #replaceBuild(build: ModBuild, gear: GearBuild): void {
    batch(() => {
      this.build.value = build;
      this.gear.value = gear;
      this.selected.value = build[this.category.value];
      this.gearSel.value = gear[this.gearSlot.value]?.piece ?? null;
    });
    this.#writeUrl();
  }

  /** Clears mods and gear; the toast's Undo puts the build back while it is shown. */
  reset(): void {
    const heroId = this.heroId.value;
    const build = this.build.value;
    const gear = this.gear.value;
    this.#replaceBuild(emptyModBuild(), emptyGearBuild());
    toast.show('Build cleared.', {
      action: {
        label: 'Undo',
        run: () => {
          if (this.heroId.value === heroId) this.#replaceBuild(build, gear);
        },
      },
    });
  }

  /** Saves the build for this hero, replacing what was saved; an empty build removes the save. */
  save(): void {
    const hero = this.hero.value;
    if (!hero) return;
    try {
      if (this.isEmpty.value) {
        this.saved.remove(hero.id);
        toast.show(`Saved build for ${hero.name} removed.`);
      } else {
        this.saved.store(hero.id, this.parts.value, this.baseTierId.value);
        toast.show(`Build saved for ${hero.name}. It opens again when you come back to ${hero.name}.`);
      }
    } catch {
      toast.show('The build could not be saved: this browser does not allow it.');
    }
  }

  async copyLink(url: string = location.href): Promise<void> {
    try {
      await navigator.clipboard.writeText(url);
      toast.show('Link copied.');
    } catch {
      toast.show('Copy this link:', { url });
    }
  }

  async copyCollectionLink(): Promise<void> {
    const path = this.saved.collectionPath();
    if (path) await this.copyLink(location.origin + path);
  }

  setCombinedView(view: CombinedView): void {
    this.combinedView.value = view;
    storeCombinedView(view);
  }

  setTier(tier: RankId): void {
    this.tierPick.value = tier;
  }

  /** Picks the rank a piece is at in the upgrade cost table; picking it again resets the table. */
  pickCostRank(i: number): void {
    this.costRank.value = this.costRank.value === i ? null : i;
  }
}

export const armory = new Armory();
