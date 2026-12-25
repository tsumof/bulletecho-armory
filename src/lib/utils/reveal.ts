/** On a narrow screen the picker sits under the overview: bring it into view when it is out of sight. */
export function revealIfHidden(el: Element | null | undefined): void {
  if (!el) return;
  const top = el.getBoundingClientRect().top;
  if (top < 0 || top > window.innerHeight - 120) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
