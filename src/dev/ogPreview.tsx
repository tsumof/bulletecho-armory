// The page behind /og-preview.html in development: how links look in a chat, with the real build images.
import { signal } from '@preact/signals';
import { render } from 'preact';
import { catalog } from '../lib/data/catalog';
import { formatPath } from '../lib/encoding/link';
import { IMAGE_WIDTH } from '../server/render/imageSvg';
import { previewFor } from '../server/render/previewTags';
import './ogPreview.css';

const SAMPLES: [name: string, path: string][] = [
  ['Full build', formatPath('twinkle', { mods: 'c4b3b3a4', gear: 'p15p15p15c2bc1ap15s12s13s15' })],
  ['High ranks and Mythic mods', formatPath('lynx', { mods: 'm1m2a1b2', gear: 'c4bc4ac49c48c47c46000000000' })],
  ['Partial build', formatPath('arnie', { mods: 'b400m100', gear: 'p1b000c41000000000000000000' })],
  ['Mods only', formatPath('blizzard', { mods: 'a4b4c4m1', gear: '000000000000000000000000000' })],
  ['Gear only', formatPath('kwon', { mods: '00000000', gear: 'p1bp1bp1bp1bp1bp1b000000000' })],
  ['Hero only: the small card', '/leviathan'],
];

const link = signal('');

/** The path of a pasted link: a whole URL, an old #a/... link or just the path. */
function toPath(input: string): string {
  try {
    const url = new URL(input.trim(), location.origin);
    return url.pathname + url.hash;
  } catch {
    return '';
  }
}

function Sample({ name, path }: { name: string; path: string }) {
  const preview = previewFor(catalog, path);
  if (!preview) return <p>This link opens no hero.</p>;
  return (
    <section>
      <h2>{name}</h2>
      <p>
        <a href={path}>{path}</a>
      </p>
      <div class="card">
        <small>Armory · Bullet Echo</small>
        <b>{preview.title}</b>
        <span>{preview.description}</span>
        <img class={preview.large ? 'large' : 'small'} src={preview.image} alt="" />
      </div>
      {preview.large && (
        <details open>
          <summary>
            Full size: <a href={preview.image}>{preview.image}</a>
          </summary>
          <img src={preview.image} width={IMAGE_WIDTH} alt="" />
        </details>
      )}
    </section>
  );
}

const Page = () => (
  <main>
    <h1>Link previews</h1>
    <label>
      Any build link: <input value={link.value} onInput={(e) => (link.value = e.currentTarget.value)} />
    </label>
    {link.value.trim() && <Sample name="Your link" path={toPath(link.value)} />}
    {SAMPLES.map(([name, path]) => (
      <Sample key={path} name={name} path={path} />
    ))}
  </main>
);

render(<Page />, document.getElementById('app')!);
