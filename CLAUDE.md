
## Language policy

- All code, identifiers, comments, commit messages, branch names, PR/MR titles and descriptions, and any project documentation MUST be written in English. No exceptions.
- Conversations with the user may be in English or Russian; user preference applies. This does NOT relax the rule above — any artifact you produce or modify (files, commits, tickets, docs) stays in English regardless of the chat language.
- If you encounter existing non-English content in code/docs/tickets, do not "translate as a side quest" — leave it unless the task explicitly asks to fix it.

## Skills and commands

- Available skills: `global-skill`, `git-commit`

## Commits

See the `git-commit` and `global-skill` skills. Summary:

- Match the style from `git log`. this project uses git flow notation.
- No `Co-authored-by` trailers, no `--author` flags.
- Verify no secrets are staged before committing.
- Commit messages in English only (see Language policy).

## Project layout

- The app is Vite + Preact (with signals) + TypeScript at the repo root: `src/` (logic in `src/lib`, components in `src/components`), data in `data/`, images in `public/img/`, docs in `docs/` (`spec.md`, `data.md`, `development.md`, `glossary/`).
- After a change run `npm run validate:data` (data), `npm run lint`, `npm run check` and `npm test`. See `docs/development.md`.
