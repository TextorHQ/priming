# Notes for coding agents

Read CONTRIBUTING.md. The short version:

- `spec/priming.md` is the protocol. `spec/*.schema.json` must agree with it field for field.
- The site in `site/` copies the Markdown in `spec/` and `docs/` at build time. Edit the source files, never `site/content/`.
- Build the site with `cd site && npm ci && npm run build` before pushing a change to it.
- Every version is exact: npm packages (no `^` or `~`) and GitHub Actions (a full commit hash, with the release in a comment).
- Commits: lowercase Conventional Commits, signed off with `git commit -s`.
