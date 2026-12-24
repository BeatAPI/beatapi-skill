# Contributing

Choose a single skill for each change.

- `beatapi-core` handles individual model and data calls.
- `beatapi-build` holds server-side integration templates.
- `beatapi-workflows` turns several calls into one deliverable.
- `beatapi-video` covers specialist video workflows and legacy task recovery.

Keep each file in the first three skills within 4,500 bytes. Put examples
under `references/` and link them from that skill’s `SKILL.md`. Keep trigger
descriptions distinct. Add a test or evaluation prompt for changed behavior.

## Update shared sources

Edit the public `SKILL.md` or `references/` at the root and run
`npm run pages:sync` to refresh the standalone video bundle. The public
index must stay under 4,500 bytes and each page at or below 4,500 bytes.

For a reviewed OpenAPI change, set `BEATAPI_OPENAPI_SOURCE` to the exact
upstream YAML file and run `npm run contract:sync`. This updates both copies
and the lock. Without that variable, `npm run contract:check` checks only
the repository copies and lock.

## Before a pull request

Run `npm run verify` to validate all four skills and build the
[standalone video ZIP](docs/submission-checklist.md). `npm run validate:skill`
runs the same tests without packaging. Use `CHECK_SKILL_LINKS=1 npm test`
to check external links. Keep credentials, private media and task data out of
commits and issue reports.

