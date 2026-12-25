import type { ComponentChildren } from 'preact';
import type { Armory } from '../../lib/state/armory';

interface Props {
  armory: Armory;
  href: string;
  class: string;
  'aria-label': string;
  children: ComponentChildren;
}

/** A link to another page of the app. A plain click opens it without a reload; any other click is the browser's. */
export function Link({ armory, href, children, ...rest }: Props) {
  const onClick = (e: MouseEvent) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    void armory.navigate(href);
  };
  return (
    <a {...rest} href={href} onClick={onClick}>
      {children}
    </a>
  );
}
