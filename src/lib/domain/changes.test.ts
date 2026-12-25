import { describe, expect, it } from 'vitest';
import { catalog } from '../data/catalog';
import { changeGroups, type ChangeRow, type GearTotals, type ModStats, type ModTotals } from './changes';

const modStats: ModStats = {
  dirs: { firingRange: 'up', reloadTime: 'down' },
  units: { fireSpread: 'fixed' },
};
const rows = (mods: ModTotals, gear: GearTotals = new Map()): ChangeRow[] =>
  changeGroups(catalog, modStats, mods, gear).flatMap((g) => g.rows);

describe('changeGroups', () => {
  it('groups the changed stats under the bar headings, gear-only stats last', () => {
    const groups = changeGroups(
      catalog,
      modStats,
      new Map([['firingRange', 18]]),
      new Map([['health', new Map([['percentage', 5]])]]),
    );
    expect(groups.map((g) => [g.name, g.rows.map((r) => r.stat.id)])).toEqual([
      ['Effective Range', ['firingRange']],
      ['Hero and other', ['health']],
    ]);
  });

  it('adds mods and gear of the same unit, coloured by whether the total helps this hero', () => {
    const [row] = rows(new Map([['reloadTime', 7]]), new Map([['reloadTime', new Map([['percentage', -9]])]]));
    expect(row.mod).toEqual({ value: 7, unit: 'percentage', cls: 'bad' });
    expect(row.total).toEqual({ value: -2, unit: 'percentage', cls: 'good' });
  });

  it('has no total when the units differ', () => {
    const [both] = rows(
      new Map(),
      new Map([
        [
          'armorPenetration',
          new Map([
            ['percentage', 18],
            ['fixed', 10],
          ]),
        ],
      ]),
    );
    expect(both.gear).toHaveLength(2);
    expect(both.total).toBeUndefined();
  });

  it("uses the hero's own unit for a stat its mods change", () => {
    expect(rows(new Map([['fireSpread', 2]]))[0].total?.unit).toBe('fixed');
  });
});
