import { batch, signal } from '@preact/signals';

export interface ToastAction {
  label: string;
  run: () => void;
}

/** The short message at the bottom of the page, with an optional link field or action button. */
class Toast {
  readonly message = signal('');
  /** A link to show in a selectable field, when copying failed. */
  readonly url = signal<string | null>(null);
  readonly action = signal<ToastAction | null>(null);
  readonly shown = signal(false);
  #timer: ReturnType<typeof setTimeout> | undefined;

  show(message: string, opts: { url?: string; action?: ToastAction } = {}): void {
    batch(() => {
      this.message.value = message;
      this.url.value = opts.url ?? null;
      this.action.value = opts.action ?? null;
      this.shown.value = true;
    });
    clearTimeout(this.#timer);
    this.#timer = setTimeout(() => this.hide(), opts.url || opts.action ? 10000 : 3500);
  }

  hide(): void {
    batch(() => {
      this.shown.value = false;
      this.action.value = null;
    });
  }

  /** Runs the action once and closes the toast. */
  runAction(): void {
    const run = this.action.value?.run;
    this.hide();
    run?.();
  }
}

export const toast = new Toast();
