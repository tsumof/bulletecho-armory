import { describe, expect, it } from 'vitest';
import { fmtBase, fmtExact, fmtInt, fmtRow, fmtVal, initials, plural, roundTo } from './format';
import { gameFmt, screenCell, screenClass, unitTotals } from './heroScreen';
import { costTable, sumSteps } from './costs';
import { catalog } from '../data/catalog';
import { RANKS, isPosition, rankIndex, rankName } from './constants';

describe('format', () => {
  it('signs changes with a real minus and a % for percentages', () => {
    expect(fmtVal(18, 'fixed')).toBe('+18');
    expect(fmtVal(-7, 'percentage')).toBe('−7%');
    expect(fmtVal(0, 'fixed')).toBe('0');
    expect(fmtVal(1200, 'fixed')).toBe('+1,200');
  });

  it('formats numbers, rows and words', () => {
    expect(fmtInt(10600)).toBe('10,600');
    expect(fmtBase(0.5, 'healthDamageModifier')).toBe('×0.50');
    expect(fmtBase(7, 'reloadTime')).toBe('7.0');
    expect(fmtRow([187, 75], 'movementSpeed')).toBe('187 / 75');
    expect(fmtBase(0.45, 'spreadFactor')).toBe('0.4');
    expect(fmtBase(1.75, 'reloadTime')).toBe('1.8');
    expect(fmtBase(0.875, 'armorDronesDamageModifier')).toBe('×0.88');
    expect(fmtExact(0.24, 'aimingTime')).toBe('0.24');
    expect(fmtExact(7, 'reloadTime')).toBe('7.0');
    expect(roundTo(1.005 * 1000, 0)).toBe(1005);
    expect(plural(1, 'mod')).toBe('1 mod');
    expect(plural(13, 'mod')).toBe('13 mods');
    expect(initials('Tactical Optics')).toBe('TO');
    expect(initials("Arnie's Prototype H Injector")).toBe('AP');
  });

  it('knows the ranks and positions', () => {
    expect(RANKS.map((r) => r.hex).join('')).toBe('123456789ab');
    expect(rankIndex('divine')).toBe(10);
    expect(rankName('immortal')).toBe('Immortal');
    expect(isPosition('m2')).toBe(true);
    expect(isPosition('d1')).toBe(false);
  });
});

describe('hero screen format', () => {
  it('prints values as the game does', () => {
    expect(gameFmt(1, 'healthDamageModifier')).toBe('X1.00');
    expect(gameFmt(7, 'reloadTime')).toBe('7.0 S');
    expect(gameFmt(0.45, 'fireRate')).toBe('0.4 S');
    expect(gameFmt(25, 'fireSpread')).toBe('25°');
    expect(gameFmt(15, 'fireSpreadMoving')).toBe('+15°');
    expect(gameFmt(null, 'reloadTime')).toBe('-');
    expect(gameFmt(undefined, 'reloadTime')).toBe('-');
    expect(gameFmt([187, 75], 'movementSpeed')).toBe('187 / 75');
    expect(gameFmt(400.4, 'visionRange')).toBe('400');
  });

  it('colours changed rows by direction; gear-only stats always help', () => {
    const line = (base: number, value: number) => ({ row: 'r', label: null, base, value, formula: '' });
    expect(screenClass({ line: line(5, 5), stat: 'x' }, {})).toBe('zero');
    expect(screenClass({ line: line(5, 6), stat: 'reloadTime' }, { reloadTime: 'down' })).toBe('bad');
    expect(screenClass({ line: line(5, 4), stat: 'reloadTime' }, { reloadTime: 'down' })).toBe('good');
    expect(screenClass({ line: line(5, 4), stat: 'health' }, {})).toBe('good');
    const aiming = { line: { ...line(0.24, 0.2), row: 'aimingTime' }, stat: 'aimingTime' };
    expect(screenClass(aiming, { aimingTime: 'down' })).toBe('zero');
  });

  it('describes a cell: plain, unknown or changed', () => {
    const results = new Map([
      [
        'health',
        {
          line: { row: 'health', label: null, base: 100, value: 110, formula: 'f' },
          from: 'src',
          stat: 'health' as const,
        },
      ],
      ['armor', { why: 'because', stat: 'armor' as const }],
    ]);
    expect(screenCell('visionRange', 400, results, {})).toEqual({ kind: 'plain', text: '400' });
    expect(screenCell('armor', 50, results, {})).toEqual({ kind: 'unknown', text: '50', title: 'because' });
    expect(screenCell('health', 100, results, {})).toEqual({
      kind: 'changed',
      was: '100',
      text: '110',
      cls: 'good',
      title: 'f\n\nsrc',
    });
  });

  it('totals changes per unit', () => {
    expect(
      unitTotals([
        { unit: 'fixed', value: 2 },
        { unit: 'percentage', value: 5 },
        { unit: 'fixed', value: 3 },
      ]),
    ).toEqual([
      ['fixed', 5],
      ['percentage', 5],
    ]);
  });
});

describe('gear upgrade costs', () => {
  const costs = catalog.gears.upgradeCosts!;

  it('builds one column pair per known type, without squad', () => {
    const t = costTable(costs)!;
    expect(t.types).toEqual(['personal', 'class', 'common']);
    expect(t.missing).toEqual([]);
    expect(t.steps).toHaveLength(10);
    expect(t.steps[0]).toMatchObject({ from: 'common', to: 'rare' });
    expect(t.steps[9]).toMatchObject({ from: 'immortal', to: 'divine' });
  });

  it('names gear kinds without known costs', () => {
    expect(costTable({ personal: costs.personal })!.missing).toEqual(['Common', 'Weaponry']);
    expect(costTable(undefined)).toBeNull();
    expect(costTable({})).toBeNull();
  });

  it('splits totals into spent and still needed', () => {
    const all = sumSteps(costs, 'common', 'nuts', 0, 10);
    expect(sumSteps(costs, 'common', 'nuts', 0, 4) + sumSteps(costs, 'common', 'nuts', 4, 10)).toBe(all);
  });
});
