# Skill directory submission checklist

## Artifact

- Repository: `https://github.com/BeatAPI/beatapi-skill`
- Skill directory: `skills/beatapi-video`
- Upload ZIP: `dist/beatapi-video-skill.zip` after
  `npm run submission:build`
- Skill name: `beatapi-video`
- Invocation: `$beatapi-video`
- License: MIT
- Product documentation: `https://beatapi.io/docs`
- API key creation: `https://beatapi.io/dashboard/apikeys`

## Before submission

1. Run `npm run contract:check`. For upstream comparison set `BEATAPI_OPENAPI_SOURCE` to the reviewed YAML file.
2. Run `npm run verify`.
3. Run the official host validator when the target directory provides one.
4. Confirm the repository is public and the default branch is `main`.
5. Confirm the Skill folder has no symlinks, generated caches, private media,
   credentials, or repository-only relative references.
6. Test a fresh clone with every prompt in `evals/evals.json`.
7. Confirm the listing distinguishes the two adapters: bundled BeatAPI MCP in
   the complete Codex plugin, or the globally installed `beatapi` CLI for a
   standalone Skill submission.
8. Capture the repository URL, one-sentence description, categories, and
   support/security links required by the directory form.

## Suggested listing copy

**Name:** BeatAPI Video

**Short description:** Run BeatAPI video workflows and recover legacy tasks.

**Long description:** Use Music Video, Ecommerce Video, Effects, Video
Analysis and Realtime sessions with BeatAPI. Review storyboard shots,
track existing tasks and verify hosted outputs. The standalone package
includes the public capability guide and OpenAPI contract.

**Standalone prerequisite:** A Skills-only submission does not include an MCP
server. Users therefore need Node.js and the globally installed `beatapi` CLI
unless their host already supplies compatible BeatAPI MCP tools.

**Categories:** Developer Tools, Data, Automation, AI Media

## Release evidence

Attach or link:

- successful CI run;
- contract SHA from `contract/contract.lock.json`;
- official Skill validator output;
- clean secret scan;
- screenshots only if they contain no credentials or private media.
