# Bullet Echo Armory

A calculator for Bullet Echo builds: pick a hero's gun mods and gear, and see what they do to the hero screen values, what the mods cost in Coils, and which set bonuses apply. A build is shared as a link.

Fan-made, not affiliated with ZeptoLab. Bullet Echo and all game images used here are © ZeptoLab.

## Quick start

Needs Node 24 (see [`.nvmrc`](.nvmrc)).

```sh
npm ci
npm run dev      # http://localhost:5173
npm test
npm run build    # static site in dist/
```

The [development guide](docs/development.md) covers the checks, the project structure and CI.

Built with [Preact](https://preactjs.com), [Preact Signals](https://preactjs.com/guide/v10/signals/), TypeScript and [Vite](https://vite.dev).

## Docs

- [Spec](docs/spec.md): what the app does and how a share link is written.
- [Data](docs/data.md): the JSON files, their conventions, and how to add a hero or gear.
- [Glossary](docs/glossary/README.md): hero, class, faction and gear names.
- [Contributing](CONTRIBUTING.md).

## License

The code is [MIT](LICENSE). The game data and images are © ZeptoLab and not covered by that license; see [LICENSE](LICENSE).
