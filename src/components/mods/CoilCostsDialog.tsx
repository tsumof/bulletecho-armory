import { useLayoutEffect, useRef } from 'preact/hooks';
import type { Hero } from '../../lib/data/types';
import { CATS } from '../../lib/domain/constants';
import { fmtInt, plural } from '../../lib/domain/format';
import { coilsOf, modAt, pathTo, unlockPath } from '../../lib/domain/mods';
import type { Armory } from '../../lib/state/armory';
import { Coil } from './Coil';

/** The Coil costs dialog: the build's total, the breakdown per category, the price of one mod per tier. */
export function CoilCostsDialog({ armory, hero }: { armory: Armory; hero: Hero }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const open = armory.costsOpen.value;
  const close = () => {
    armory.costsOpen.value = false;
  };

  // The dialog follows armory.costsOpen; closing it any way (Escape, backdrop, Close) clears the flag.
  useLayoutEffect(() => {
    if (open) dialog.current?.showModal();
    else dialog.current?.close();
  }, [open]);

  return (
    <dialog
      id="costs"
      aria-labelledby="costs-title"
      ref={dialog}
      onClose={close}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
    >
      {open && <CoilCosts armory={armory} hero={hero} onClose={close} />}
    </dialog>
  );
}

function CoilCosts({ armory, hero, onClose }: { armory: Armory; hero: Hero; onClose: () => void }) {
  const { config, coilsByTier } = armory.catalog;
  const build = armory.build.value;
  const unlock = unlockPath(build, coilsByTier);
  const firstMythic = coilsOf(pathTo('m1'), coilsByTier);
  const wholeWeapon = CATS.length * (firstMythic + coilsByTier.Mythic);
  return (
    <>
      <div class="ph">
        <span id="costs-title">Coil costs</span>
      </div>
      <div class="pb">
        <div class="total">
          <span class="big">
            <Coil n={unlock.coils} />
          </span>
          <span>Coils to unlock this build · {plural(unlock.mods, 'mod')}</span>
        </div>
        <table class="ctable">
          <thead>
            <tr>
              <th>Category</th>
              <th>Equipped</th>
              <th class="num">Mods</th>
              <th class="num">Coils</th>
            </tr>
          </thead>
          <tbody>
            {config.categories.map((c) => {
              const pos = build[c.id];
              const cost = unlock.perCategory[c.id];
              return (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td>
                    {pos ? (
                      <>
                        <span class="pos">{pos}</span> {modAt(hero, c.id, pos).name}
                      </>
                    ) : (
                      '—'
                    )}
                  </td>
                  <td class="num">{cost.mods || '—'}</td>
                  <td class="num">{cost.mods ? <Coil n={cost.coils} /> : '—'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <h3 class="sh">Price of one mod</h3>
        <ul class="prices">
          {config.tiers.map((t) => (
            <li key={t.id} class={`t-${t.id}`}>
              <b>{t.id}</b>
              <Coil n={t.coils} />
            </li>
          ))}
        </ul>
        <p class="hint">
          Each mod needs the one above it in its line. A Mythic mod needs tier IV in all three lines, so the first
          Mythic of a category costs {fmtInt(firstMythic)} Coils. Unlocking every mod of the weapon costs{' '}
          {fmtInt(wholeWeapon)} Coils.
        </p>
        <p class="hint">Costs count from nothing: the builder doesn't know which mods you have already unlocked.</p>
      </div>
      <div class="dlg-foot">
        <button class="btn" autofocus onClick={onClose}>
          Close
        </button>
      </div>
    </>
  );
}
