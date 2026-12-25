import { render } from 'preact';
import { App } from './App';
import { trackPages } from './lib/analytics';
import { loadImageIndexes } from './lib/state/images';
import { armory } from './lib/state/armory';
import './styles/index.css';

render(<App armory={armory} />, document.getElementById('app')!);

// The sprite sheet indexes are optional: the page works without them and fills in the images once they load.
void loadImageIndexes();
trackPages(armory);
// Back and forward, and an old #a/... link pasted while the page is open.
window.addEventListener('popstate', () => void armory.route());
void armory.route();
