# Local development

How to set up, run, test and build Armory on your machine. What the app does is in the [spec](spec.md); how the data files work is in [data.md](data.md).

## Prerequisites

- **Node 24.** The version is in [`.nvmrc`](../.nvmrc), so `nvm use` (or `fnm use`) picks it. Node 22.18 or newer also works: the scripts in `scripts/` are TypeScript that Node runs as it is.
- **npm**, which comes with Node.

Nothing else: there is no database and no environment variable. The only server code is the link preview function, which local development doesn't need.

## Set up

```sh
nvm use
npm ci
```

`npm ci` installs the exact versions in `package-lock.json`. The built page contains two of them, `preact` and `@preact/signals`; the rest are development tools.

## Run

```sh
npm run dev
```

Open http://localhost:5173. The page reloads when you save a file in `src/` or `data/`. The build is in the URL, so it is still there after the reload. Links work as on the live site, e.g. http://localhost:5173/lynx/1WeMmcDj.

## Test

```sh
npm test             # every test once
npm run test:watch   # re-runs the tests for what you change
npm run test:ci      # with coverage, as CI runs it; the HTML report is in coverage/index.html
```

There are two Vitest projects, set in [`vite.config.ts`](../vite.config.ts):

| Project | Environment | Files | What they test |
|---|---|---|---|
| `unit` | Node | `src/lib/**/*.test.ts`, `src/server/**/*.test.ts`, `scripts/**/*.test.ts` | The logic: Coils, share links, results, storage, link previews, the data validator. They read the real data files. |
| `dom` | jsdom | `src/**/*.dom.test.ts`, `src/**/*.dom.test.tsx` | The app state and the page, through [Testing Library](https://testing-library.com/docs/preact-testing-library/intro): clicks, keys, the URL and local storage. |

Coverage of `src/lib` and `src/server/render` must stay at 90% of lines, statements and functions, and 85% of branches, or `test:ci` fails.

Run one file or one test with `npx vitest run src/lib/encoding/link.test.ts` or `npx vitest run -t "Undo"`.

## Check

```sh
npm run validate:data   # data files against their schemas and each other
npm run lint            # ESLint, then Prettier in check mode
npm run check           # TypeScript, for the app and for the scripts
npm run format          # Prettier and ESLint fixes, written to the files
```

Run them before you push; CI runs the same commands. `data/`, `docs/`, Markdown and `public/` are left out of Prettier, so the data keeps its hand-made layout.

## Build

```sh
npm run build     # writes dist/ and dist-server/
npm run preview   # serves dist/ on http://localhost:4173
```

`dist/` is a static site. It has to be served from the root of a domain, by a host that answers unknown paths with `index.html`: hero and build links are paths without a file. `config.json`, `roster.json` and `gears.json` are bundled with the page; each hero file is its own small chunk, loaded when the hero opens. The images in `public/img/` are copied as they are.

`dist-server/buildImage.js` draws the [build images](spec.md#link-previews) with sharp. Vercel runs it through `api/build-image.js`, with the hero and gear sheets that `vercel.json` adds to it. The dev server draws the same images: open http://localhost:5173/og-preview.html to see the cards.

`dist-server/preview.js` is the [link preview](spec.md#link-previews) function, bundled from `src/server/preview.ts` with the data and the built `index.html`. Vercel runs it through `api/preview.js`. The dev and preview servers don't, so every page has the general tags there. To see a build's tags, run this after a build:

```sh
node -e 'import("./api/preview.js").then(async (m) => console.log(await (await m.default.fetch(new Request("http://localhost/lynx/1WeMmcDj"))).text()))' | grep og:
```

## Project structure

```
api/preview.js         the Vercel Function for link previews; loads dist-server/preview.js
api/build-image.js     the Vercel Function for build images; loads dist-server/buildImage.js
data/                  JSON data and its schemas (see docs/data.md)
public/                favicons and img/ (sprite sheets and their index.json), copied to dist/ as they are
scripts/
  validate-data.ts     npm run validate:data
src/
  main.tsx             renders App, loads the image indexes, routes on back and forward
  App.tsx              Hero Collection or hero page
  styles/              global CSS; tokens.css holds the colours
  lib/                 plain TypeScript, no DOM except where noted
    data/              types, catalog.ts (config, roster, gears and lookups), heroes.ts (lazy hero files)
    domain/            the rules: mods.ts (paths, Coils), gear.ts, results.ts (base → result), changes.ts, heroScreen.ts,
                       costs.ts, format.ts; tree.ts and sprites.ts: where a mod or an image is drawn
    encoding/          link.ts: parse and format the share link; codes.ts: a build's readable codes; pack.ts: its short codes
    storage/           local storage: saved builds, remembered gear ranks, the view preference
    state/             armory.ts: the page state, routing and actions; saved.ts: the saved builds; images.ts; toast.ts
    utils/             class names, double tap, hexagon points, scroll into view
  components/          one folder per part of the page: collection, hero, mods, gear, combined
    layout/            what every page has: links, toast, footer
    common/            building blocks that only show what they are given: buttons, icons, the selection panel
  server/              runs on Vercel, not in the page
    preview.ts         answers hero and build paths with their link preview
    buildImage.ts      answers build image paths with a PNG
    render/            the preview tags, the image paths and the drawing, without a server
  dev/                 the page behind og-preview.html, in development only
  test/                test helpers and the jsdom setup
docs/                  spec, data docs, glossary, this guide
```

- **Imports go one way:** `components` → `state` → `encoding` and `storage` → `domain` → `data`; `storage` may use `encoding`. `server` uses `encoding` and what is below it, and the app never imports `server`. Components reach local storage through `state`. ESLint checks this; the list is in [`eslint.config.js`](../eslint.config.js). Code that only the server uses goes in `src/server`, not in `src/lib`.
- **Components:** a panel takes the `Armory`; the small parts inside it take data and callbacks, so they can be reused. Something used by two parts of the page goes in `common/`, which doesn't know the `Armory`.
- **Where logic goes:** a rule of the game or of the page goes in `src/lib/domain` as a function with a test. Components read the state and call its actions; they hold no rules of their own.
- **State:** one `Armory` object ([`armory.ts`](../src/lib/state/armory.ts)) holds the open hero, the build, the picker and the panels. Its fields are [signals](https://preactjs.com/guide/v10/signals/): a component that reads `armory.build.value` while rendering re-renders when the build changes, with no hooks or subscriptions. Replace objects such as the build instead of editing them in place, or nothing re-renders. Every change to the build writes the URL with `history.replaceState`.
- **Local storage isn't reactive:** read saved builds through `armory.saved` ([`saved.ts`](../src/lib/state/saved.ts)), which re-renders what depends on them after a write.
- **Page views:** [`analytics.ts`](../src/lib/analytics.ts) reports the Hero Collection as `/` and each hero as `/hero/<id>` to Vercel Web Analytics, because Vercel's own tracking would count every change to a build as a view. In development they are only logged to the console.
- **JSX:** Vite compiles it from the `jsx` options in `tsconfig.json`, so there is no Preact plugin or Babel. Use `class`, not `className`.
- **Few runtime dependencies:** only `preact`, `@preact/signals` and `@vercel/analytics`. Routing, storage, the double tap and the toast are small utilities in `src/lib`. Ask before adding a package the page loads.

## CI

[`.gitlab-ci.yml`](../.gitlab-ci.yml) runs on merge requests and on the default branch, with Node 24:

| Stage | Job | Command |
|---|---|---|
| check | `validate-data` | `npm run validate:data` |
| check | `lint` | `npm run lint` |
| check | `typecheck` | `npm run check` |
| test | `test` | `npm run test:ci`, with JUnit and Cobertura reports in the merge request |
| build | `build` | `npm run build`, with `dist/` kept for a week |

## Troubleshooting

- **`node: bad option` or a syntax error in `scripts/`:** Node is older than 22.18. Run `nvm use`.
- **A hero opens with no mod glyphs or gear images:** the image indexes in `public/img/*/index.json` failed to load; the page then falls back to initials and its own glyphs. Check the browser console.
- **Tests pass locally but CI fails on `lint`:** run `npm run format` and commit the result.
