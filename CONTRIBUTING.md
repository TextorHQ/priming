# Contributing to Priming

Priming is a protocol, so a change here changes what every server and harness must do. Changes start in the open, with the reasons written down.

## Ways to help

- **Ask a question or point out a gap** in an issue. Quote the part of the spec you mean.
- **Propose a change** in a discussion first. Say what breaks for servers and harnesses today, and what the change costs each of them.
- **Report an implementation.** Add a row to the table in `README.md`.

## Rules for changes to the spec

- A change to the request, the answer, the memory block or a promise is a new draft version. Say in the pull request which version it starts, and add a line under "Versions" in the spec.
- Keep the schemas in step with the text. A field in one is a field in the other.
- Name the evidence for a promise: a test in an implementation, or a reason it can't be checked from outside.
- Write by Orwell's six rules: short words, active voice, no stale figures of speech, no jargon, cut what can be cut.
- The key words MUST, SHOULD and MAY follow BCP 14. Use them in capitals only when you mean them that way.

## Pull requests

- Commits use lowercase Conventional Commits (`feat:`, `fix:`, `docs:`). `CHANGELOG.md` is built from them.
- Sign off every commit (`git commit -s`) under the [Developer Certificate of Origin](https://developercertificate.org). By signing off, you agree that your contribution is licensed under CC BY 4.0.
- Build the site before you push a change to it: `cd site && npm ci && npm run build`.
