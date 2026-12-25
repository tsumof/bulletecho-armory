import type { ComponentChildren } from 'preact';

interface Props {
  /** What is selected, for the hint: "Double-click a mod to equip or remove it." */
  noun: 'mod' | 'piece';
  /** The selection's name, as a banner. */
  title: ComponentChildren;
  /** Where the selection belongs, on the right of the title. */
  where: string;
  equipped: boolean;
  /** The name of what equipping the selection would replace. */
  replaces?: string | false | null;
  onEquip: () => void;
  onRemove: () => void;
  /** The effects. */
  children: ComponentChildren;
}

/** The mod or piece selected in a picker: its name, its effects, and Equip or Remove. */
export const SelectionPanel = ({ noun, title, where, equipped, replaces, onEquip, onRemove, children }: Props) => (
  <div class="sel">
    <div class="sel-head">
      {title}
      <span class="line-lbl">{where}</span>
    </div>
    {children}
    <div class="sel-actions">
      {equipped ? (
        <button class="btn btn-remove" onClick={onRemove}>
          Remove
        </button>
      ) : (
        <button class="btn" onClick={onEquip}>
          Equip
        </button>
      )}
      <span class="sel-hints">
        <span class="hint">
          <span class="hint-mouse">Double-click a {noun} to equip or remove it.</span>
          <span class="hint-touch">Double-tap a {noun} to equip or remove it.</span>
        </span>
        {replaces && <span class="hint">Equipping replaces {replaces}.</span>}
      </span>
    </div>
  </div>
);
