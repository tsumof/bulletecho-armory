import { describe, expect, it } from 'vitest';
import { cx } from './cx';
import { createDoubleTap } from './doubleTap';
import { hexPoints } from './hex';

describe('double tap', () => {
  it('completes a double on the same target within the window', () => {
    const tap = createDoubleTap(450);
    expect(tap('a1', { now: 0 })).toBe(false);
    expect(tap('a1', { now: 300 })).toBe(true);
    // The pair is used up: a third tap starts a new pair.
    expect(tap('a1', { now: 400 })).toBe(false);
  });

  it('needs the same target and the window', () => {
    const tap = createDoubleTap(450);
    tap('a1', { now: 0 });
    expect(tap('a2', { now: 100 })).toBe(false);
    expect(tap('a2', { now: 600 })).toBe(false);
  });

  it('never completes a double from the keyboard, but starts a pair', () => {
    const tap = createDoubleTap(450);
    tap('a1', { now: 0 });
    expect(tap('a1', { now: 100, keyboard: true })).toBe(false);
    expect(tap('a1', { now: 200 })).toBe(true);
  });
});

it('draws a pointy-top hexagon', () => {
  expect(hexPoints(10)).toBe('0.0,-10.0 8.7,-5.0 8.7,5.0 0.0,10.0 -8.7,5.0 -8.7,-5.0');
});

it('joins class names and leaves out the falsy ones', () => {
  expect(cx('slot', false, null, undefined, '', 'is-pick')).toBe('slot is-pick');
});
