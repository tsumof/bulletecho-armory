import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import type { Piece } from '../data/types';
import { parseGear } from '../encoding/codes';
import {
  canWear,
  effectRow,
  emptyGearBuild,
  forEachGearEffect,
  groupStats,
  isRankUnknown,
  pieceSlug,
  piecesFor,
  pieceSummary,
  reachedSets,
  setProgress,
  sumGear,
  valueAt,
} from './gear';

const piece = (id: string): Piece => catalog.pieceById[id];
const arnieSquad = (rank: string) =>
  parseGear(catalog, 'arnie', 'enforcer', `000000000000000000s1${rank}s1${rank}s1${rank}`).gear;

describe('who can wear a piece', () => {
  it('lets anyone wear common pieces and only the named class or hero wear the others', () => {
    expect(canWear(piece('tacticalOptics'), 'lynx', 'sniper')).toBe(true);
    expect(canWear(piece('bioNodeHeart'), 'lynx', 'sniper')).toBe(false);
    expect(canWear(piece('lynxCompositeGloves'), 'lynx', 'sniper')).toBe(true);
    expect(canWear(piece('lynxCompositeGloves'), 'arnie', 'enforcer')).toBe(false);
  });

  it('lists the pieces of a slot Personal first, then Weaponry, Common and Squad, A to Z', () => {
    const arm = piecesFor(catalog, 'arm', 'lynx', 'sniper');
    expect(arm[0].type).toBe('personal');
    const kinds = arm.map((p) => p.type);
    expect(kinds.indexOf('common')).toBeGreaterThan(kinds.lastIndexOf('personal'));
    const commons = arm.filter((p) => p.type === 'common').map((p) => p.name);
    expect(commons).toEqual([...commons].sort((a, b) => a.localeCompare(b)));
  });

  it('gives set pieces the code of their set', () => {
    expect(pieceSlug(catalog, piece('tacticalOptics'))).toBe('c4');
    expect(pieceSlug(catalog, piece('arniePrototypeHInjector'))).toBe('s1');
  });
});

describe('values at a rank', () => {
  it('reads per-rank values, or the one value of a set bonus', () => {
    expect(valueAt(piece('spikedShoulder').effects[0], 'divine')).toBe(18);
    expect(valueAt(piece('spikedShoulder').effects[0], null)).toBeUndefined();
    expect(valueAt({ stat: 'health', unit: 'fixed', value: 5 }, null)).toBe(5);
  });

  it('summarises a piece at a rank, or as its range', () => {
    expect(pieceSummary(catalog, piece('spikedShoulder'), 'divine')).toBe('Armor Penetration +18%');
    expect(pieceSummary(catalog, piece('spikedShoulder'), null)).toBe('Armor Penetration +2% to +18%');
  });

  it('marks ranks without any known value', () => {
    const p: Piece = { ...piece('spikedShoulder'), effects: [{ stat: 'health', unit: 'fixed', values: { epic: 3 } }] };
    expect(isRankUnknown(p, 'epic')).toBe(false);
    expect(isRankUnknown(p, 'divine')).toBe(true);
    expect(pieceSummary(catalog, p, null)).toBe('Maximum Health +3 at Epic');
    expect(pieceSummary(catalog, { ...p, effects: [{ stat: 'health', unit: 'fixed', values: {} }] }, null)).toBe(
      'Maximum Health: not known yet',
    );
  });

  it('describes effect rows for the lists', () => {
    const gloves = piece('tacticalGloves');
    const lynxOnly = gloves.effects.find((e) => e.heroes)!;
    expect(effectRow(catalog, 'lynx', lynxOnly, 'divine', false)).toMatchObject({
      note: 'Lynx only',
      value: { kind: 'value', text: '−39%' },
      off: false,
    });
    expect(effectRow(catalog, 'arnie', lynxOnly, 'divine', false).off).toBe(true);
    expect(effectRow(catalog, 'lynx', lynxOnly, null, false).value).toEqual({ kind: 'pick' });
    const injector = piece('arniePrototypeHInjector').effects[0];
    expect(effectRow(catalog, 'arnie', injector, 'rare', true)).toMatchObject({
      name: 'Maximum Health',
      note: 'you and allies within 400',
    });
    const ability = catalog.setById.arnieRaptureInBattle.bonuses[0].effects[0];
    expect(effectRow(catalog, 'arnie', ability, 'rare', true)).toMatchObject({ value: { kind: 'ability' }, note: '' });
    expect(effectRow(catalog, 'arnie', { stat: 'health', unit: 'fixed', values: {} }, 'rare', true).value).toEqual({
      kind: 'unknown',
    });
    expect(
      effectRow(catalog, 'arnie', { stat: 'health', unit: 'fixed', values: { epic: 1 } }, 'rare', true).value,
    ).toEqual({
      kind: 'unknownAtRank',
    });
  });
});

describe('sets', () => {
  it('counts set pieces and reads bonuses at the lowest equipped rank', () => {
    const gear = parseGear(catalog, 'arnie', 'enforcer', '000000000000000000s1bs14s19').gear;
    const [p] = setProgress(catalog, gear);
    expect(p).toMatchObject({ count: 3, size: 3, rank: 'legendary' });
    expect(reachedSets(catalog, gear)[0].reached).toHaveLength(1);
  });

  it('leaves out sets with no bonus reached', () => {
    const gear = parseGear(catalog, 'arnie', 'enforcer', '000000000000000000s1b000000').gear;
    expect(setProgress(catalog, gear)).toHaveLength(1);
    expect(reachedSets(catalog, gear)).toEqual([]);
  });
});

describe('summed gear', () => {
  it('sums per stat and unit and skips ability text', () => {
    const { totals, unknown } = sumGear({ catalog, heroId: 'arnie', gear: arnieSquad('b'), tier: null });
    expect(totals.get('health')).toEqual(new Map([['percentage', 11]]));
    expect(totals.get('armorResistance')).toEqual(new Map([['fixed', 16]]));
    expect(totals.has('ability')).toBe(false);
    expect(unknown).toBe(0);
  });

  it("caps gear at the hero's tier and says so in the source", () => {
    const seen: string[] = [];
    forEachGearEffect({ catalog, heroId: 'arnie', gear: arnieSquad('b'), tier: 'immortal' }, (e, v, from) => {
      if (e.stat === 'health') seen.push(`${v} ${from}`);
    });
    expect(seen).toEqual(["10 Arnie's Prototype H Injector (Divine, works as Immortal)"]);
  });

  it('keeps fixed and percentage changes of one stat apart', () => {
    const gear = parseGear(catalog, 'kwon', 'gunner', '000000c1b000p1b000000000000').gear;
    const { totals } = sumGear({ catalog, heroId: 'kwon', gear, tier: null });
    expect(totals.get('armorPenetration')).toEqual(
      new Map([
        ['percentage', 18],
        ['fixed', 10],
      ]),
    );
  });

  it('counts effects without a value as unknown', () => {
    const gear = { ...emptyGearBuild(), head: { piece: 'tacticalOptics', rank: 'divine' as const } };
    const broken = {
      ...catalog,
      pieceById: {
        ...catalog.pieceById,
        tacticalOptics: {
          ...piece('tacticalOptics'),
          effects: [{ stat: 'health' as const, unit: 'fixed' as const, values: {} }],
        },
      },
    };
    expect(sumGear({ catalog: broken, heroId: 'lynx', gear, tier: null }).unknown).toBe(1);
  });

  it('groups stats under the bar headings, gear-only stats last', () => {
    const groups = groupStats(catalog, new Set(['health', 'firingRange', 'reloadTime']));
    expect(groups.map((g) => g.name)).toEqual(['Fire Rate', 'Effective Range', 'Hero and other']);
  });
});
