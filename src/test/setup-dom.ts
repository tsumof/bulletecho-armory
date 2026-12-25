// jsdom doesn't implement scrolling or modal dialogs; the app only needs them to exist.
import { cleanup } from '@testing-library/preact';
import { afterEach, beforeEach, vi } from 'vitest';

window.scrollTo = vi.fn() as unknown as typeof window.scrollTo;
Element.prototype.scrollIntoView = vi.fn();
HTMLDialogElement.prototype.showModal ??= function (this: HTMLDialogElement) {
  this.open = true;
};
HTMLDialogElement.prototype.close ??= function (this: HTMLDialogElement) {
  this.open = false;
  this.dispatchEvent(new Event('close'));
};

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, '', '/');
});

afterEach(cleanup);
