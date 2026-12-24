<p align="center">
  <img src="assets/readme/cover.svg" alt="BeatAPI Agent Skill — teach compatible Agents to discover, inspect, and run capabilities" width="100%" />
</p>

<p align="center">
  <a href="https://beatapi.io/"><strong>Explore BeatAPI</strong></a> ·
  <a href="https://beatapi.io/dashboard/apikeys">Create an API key</a> ·
  <a href="https://beatapi.io/SKILL.md">Agent setup</a> ·
  <a href="#install">Install</a>
</p>

# BeatAPI Agent Skills

Use one BeatAPI account to read a product page, turn verified details into a
storyboard and render a short ad. Or use a single skill to check a model's
price, compare public posts or add a server endpoint to your app.

| Skill | Choose it for | Example request |
| --- | --- | --- |
| [beatapi-core](skills/beatapi-core/SKILL.md) | Individual model, social, Web or SEO calls via MCP or CLI | “Find BeatAPI video models that accept two images and estimate the cost. Stop before Run.” |
| [beatapi-build](skills/beatapi-build/SKILL.md) | Server integrations in TypeScript, Python and Next.js | “Add BeatAPI text and resumable media jobs. Test with mocks.” |
| [beatapi-workflows](skills/beatapi-workflows/SKILL.md) | Product ads, competitor research and character continuity | “Plan a BeatAPI competitor report across five platforms and quote the pilot.” |
| [beatapi-video](skills/beatapi-video/SKILL.md) | Existing media toolkit, including manual storyboards, effects and task recovery | “Check my BeatAPI task and show the finished clip without starting another.” |

## Install

In an Agent Skills project, install the four named skills together or keep
just the names you want.

```sh
npx skills add BeatAPI/beatapi-skill --full-depth --skill beatapi-core beatapi-build beatapi-workflows beatapi-video
```

To inspect the selection before installing, run
`npx skills add BeatAPI/beatapi-skill --full-depth --list`.
The plain `npx skills add BeatAPI/beatapi-skill` command can stop at the
original [root skill](SKILL.md), named `beatapi`. Full discovery includes
that entry alongside the four directories. From a local checkout, use
`npx skills add ./skills --list` to see just the four.

For a host that reads a single setup URL, give it this instruction.

```text
set up https://beatapi.io/SKILL.md
```

## Connect an execution adapter

- **Hosted MCP** for small queries. Connect `https://beatapi.io/mcp` with
  bearer authentication through your host's secret store.
- **CLI** for large research results and media. Use Node.js 20.19+ on the
  20.x line or 22.12+. CLI 0.4.0 does not support `npx beatapi init`.
  Check `npx beatapi --help` for your version or use the terminal setup below.

```sh
npm install --global beatapi
beatapi auth login
beatapi auth status
```

Create a key in the [dashboard](https://beatapi.io/dashboard/apikeys).
For servers and CI, configure `BEATAPI_API_KEY` privately. Keep credentials
out of chat, browser code and logs. Installing skills adds instructions
only. It does not grant access or authorize spending.

## Try discovery without a paid run

```sh
beatapi capabilities search --query 'web read' --kind data
# If the search returned this reference, inspect it.
beatapi capabilities inspect data:web.read
```

With MCP use `capabilities_search` then `capabilities_inspect`. Check the
current schema, readiness and tier, or consult [live pricing](https://api.beatapi.io/v1/pricing).
Only use `capabilities_run` for explicitly authorized work. Data reads can
also cost money. See the [API docs](https://beatapi.io/docs) and
[agent setup](https://beatapi.io/SKILL.md).

## Verification and releases

Run `npm test` for offline checks. Set `CHECK_SKILL_LINKS=1` to also fetch
external Markdown links. Run `npm run verify` for the full contract,
validation, test and ZIP build sequence. The [public pages](references/)
are mirrored into `beatapi-video`. Its reviewed OpenAPI snapshot stays
locked to the repository copy. Use `npm run contract:sync` only after
reviewing an upstream update.

`npm run submission:build` packages only `dist/beatapi-video-skill.zip`.
See the [submission checklist](docs/submission-checklist.md) for that
standalone release. The other skills install directly from their folders.

## Also Available On

[![Try AI Image Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Image%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj) [![Try AI Video Suite on RapidAPI](https://img.shields.io/badge/Try%20on%20RapidAPI-AI%20Video%20Suite-0055DA?style=flat-square)](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5)

- **RapidAPI Hub (AI Image Suite):** [AI Image Generator & Editor API on RapidAPI](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj) — official BeatAPI access channel on RapidAPI Hub
- **RapidAPI Hub (AI Video Suite):** [AI Video Generator API on RapidAPI](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5) — official BeatAPI access channel on RapidAPI Hub
- **RapidAPI Hub (Veo 3.1):** [Veo 3.1 API on RapidAPI](https://rapidapi.com/kh844257437/api/veo-3-1-api-ai-text-image-to-video-8s-native-audio) — official BeatAPI access channel on RapidAPI Hub
- **Apify Store:** [Nano Banana 3 Actor](https://apify.com/beatapi/beatapi-nano-banana-3) · [Seedream 5.5 Actor](https://apify.com/beatapi/beatapi-seedream-5-5) — official BeatAPI access channels on Apify Store

## Security

Do not place API keys, webhook secrets, private media, or customer task data in
prompts, fixtures, screenshots, or public issues. See [SECURITY.md](SECURITY.md).

## License

MIT

<p align="center">
  Built by <a href="https://beatapi.io/"><strong>BeatAPI</strong></a> — professional capability layer for any agent.
</p>
