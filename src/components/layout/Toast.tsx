import { useLayoutEffect, useRef } from 'preact/hooks';
import { toast } from '../../lib/state/toast';
import { cx } from '../../lib/utils/cx';

export function Toast() {
  const input = useRef<HTMLInputElement>(null);
  const shown = toast.shown.value;
  const url = toast.url.value;
  const action = toast.action.value;

  // Select the link at once so it can be copied by hand.
  useLayoutEffect(() => {
    if (shown && url) input.current?.select();
  }, [shown, url]);

  return (
    <div id="toast" class={cx(shown && 'show')} role="status" aria-live="polite">
      {toast.message.value}
      {url && <input ref={input} readonly value={url} aria-label="Link to this build" />}
      {action && (
        <button class="toast-act" onClick={() => toast.runAction()}>
          {action.label}
        </button>
      )}
    </div>
  );
}
