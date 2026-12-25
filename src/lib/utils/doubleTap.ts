/**
 * Tells a double click or double tap on the same target apart from two single ones, by hand: mobile
 * browsers don't fire dblclick reliably, and the old page re-rendered between the two clicks.
 * Returns a function to call on every activation; it answers whether this one completes a double.
 * Keyboard activations never complete a double, but they do start a new pair.
 */
export function createDoubleTap(windowMs = 450) {
  let last: { key: string | null; time: number } = { key: null, time: 0 };
  return (key: string, opts: { keyboard?: boolean; now?: number } = {}): boolean => {
    const now = opts.now ?? performance.now();
    const isDouble = !opts.keyboard && last.key === key && now - last.time < windowMs;
    last = isDouble ? { key: null, time: 0 } : { key, time: now };
    return isDouble;
  };
}
