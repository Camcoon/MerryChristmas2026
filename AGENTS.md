# Agent Instructions

## Private notes: do not read

`docs/notes/` is the repository owner's private scratch space. It is intentionally
git-ignored and exists only on this machine.

- Do **not** read, open, search, index, summarize, or quote anything under `docs/notes/`.
- Do **not** add it to version control. Leave the `docs/notes/` rule in `.gitignore`
  so it is never committed or pushed.
- Treat the folder as out of scope unless the owner explicitly asks you to work
  inside it in the current conversation.

## Photos: never commit

All pictures live in `christmas-site/assets/images/` and must never be committed
or pushed. `christmas-site/.gitignore` (and the matching rules in the root
`.gitignore`) block every image extension there while still allowing `.gitkeep`
and `README.md`.

- Keep photos on disk; only ever untrack them from the index (`git rm --cached`).
- Never run `git clean -fdx` and never `git reset --hard` in a way that removes
  ignored files inside `christmas-site/assets/images/`.

## Globe Photo Layout & Caption Rules

- Always run `node christmas-site/scripts/sync-globe-images.js` after adding,
  renaming, or removing photos. This command is also documented in the README.
- Never hardcode year-specific gallery CSS. Rely on the automatic
  `data-layout="1"|"2"|"3"|"4"|"5"|"6"|"many"` system.
- Never commit image files in `christmas-site/assets/images/`.

## Repository layout

The repo is just the static site and its docs: `christmas-site/`, `docs/`,
`README.md`, and this file. Do not add template or monorepo scaffolding
(package manager files, `cli/`, `www/`, CI workflows for other projects, and so
on).
