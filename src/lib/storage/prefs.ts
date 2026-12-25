import { readString, writeStringQuietly } from './local';

/** The combined panel's views: the game's hero screen, or the table of changes. */
export type CombinedView = 'screen' | 'changes';

const VIEW_KEY = 'armory.combinedView';

export const loadCombinedView = (): CombinedView => (readString(VIEW_KEY) === 'changes' ? 'changes' : 'screen');

export const storeCombinedView = (view: CombinedView): void => writeStringQuietly(VIEW_KEY, view);
