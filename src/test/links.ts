import { formatPath } from '../lib/encoding/link';

/** The share link of a build written in readable codes: short('/lynx/a4000000-c45…') is /lynx/<packed code>. */
export function short(path: string): string {
  const [, hero, codes] = path.split('/');
  const [mods, gear = '0'.repeat(27)] = codes.split('-');
  return formatPath(hero, { mods, gear });
}
