interface Props<Id extends string> {
  label: string;
  options: readonly (readonly [id: Id, name: string])[];
  value: Id;
  onPick: (id: Id) => void;
}

/** A row of joined buttons, one of them picked. */
export const SegmentedControl = <Id extends string>({ label, options, value, onPick }: Props<Id>) => (
  <span class="seg" role="tablist" aria-label={label}>
    {options.map(([id, name]) => (
      <button key={id} class="seg-btn" role="tab" aria-selected={id === value} onClick={() => onPick(id)}>
        {name}
      </button>
    ))}
  </span>
);
