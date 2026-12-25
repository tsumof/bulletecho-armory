/** Joins class names, leaving out the falsy ones: cx('slot', picked && 'is-pick'). */
export const cx = (...names: (string | false | null | undefined)[]): string => names.filter(Boolean).join(' ');
