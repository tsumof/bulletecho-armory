import { cx } from '../../lib/utils/cx';
import { Icon, type IconId } from './Icon';

interface Props {
  icon: IconId;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  class?: string | false;
  /** The browser's own tooltip. */
  title?: string;
  /** A longer explanation, shown under the button on hover or keyboard focus. */
  tip?: { id: string; text: string; class?: string };
}

/** A square button with only an icon. */
export function IconButton({ icon, label, onClick, disabled, class: cls, title, tip }: Props) {
  const button = (
    <button
      class={cx('icon-btn', cls)}
      disabled={disabled}
      aria-label={label}
      aria-describedby={tip?.id}
      title={title}
      onClick={onClick}
    >
      <Icon id={icon} />
    </button>
  );
  if (!tip) return button;
  return (
    <span class={cx('tip-wrap', tip.class)}>
      {button}
      <span class="tip" id={tip.id} role="tooltip">
        {tip.text}
      </span>
    </span>
  );
}
