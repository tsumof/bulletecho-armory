# Contributing

Thanks for helping. Most changes are one of two kinds: the game changed and the data needs updating, or the app needs a fix or a feature. Set up first with the [development guide](docs/development.md).

## Data updates

The data is in [`data/`](data/); [docs/data.md](docs/data.md) explains the files and their conventions.

1. Edit the JSON. Editors that support JSON Schema, such as VS Code, check it as you type.
2. Run `npm run validate:data` and fix every error.
3. Open the hero in `npm run dev` and compare the numbers with the game.
4. In the merge request, say where the values come from: a screenshot, a recording or a patch note. Mark values you couldn't read as such rather than guessing.

Names and ids follow the [glossary](docs/glossary/README.md). Update [docs/data.md](docs/data.md) only when the structure or a convention changes, not for new values.

## Code changes

- **Tests:** add or change a test for every change in behaviour. Rules go in `src/lib` with a unit test; what the page does goes in a `*.dom.test.ts` or `*.dom.test.tsx`.
- **Checks:** `npm run lint`, `npm run check` and `npm test` must pass. CI runs them on every merge request.
- **Dependencies:** the page loads only `preact` and `@preact/signals`. Write a small utility first, and ask in an issue before adding a package the page loads.
- **Spec:** when the page behaves differently, update [docs/spec.md](docs/spec.md) in the same merge request.
- **Share links:** links already shared must keep opening the same build. A change to the codes needs a new version marker (see the spec).

## Commits

Commit messages follow git flow style: `feat: …`, `fix: …`, `docs: …`, `test: …`, `ci: …`, `chore: …`. Write them, and everything else in the repo, in English.

## License

By contributing you agree that your code is released under the [MIT license](LICENSE).
