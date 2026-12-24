<p align="center">
  <img src="assets/readme/cover.svg" alt="BeatAPI Agent Skills — one key for AI models, social media and web data" width="100%" />
</p>
<p align="center">
  <a href="https://beatapi.io">Website</a> ·
  <a href="https://beatapi.io/docs">Docs</a> ·
  <a href="https://beatapi.io/dashboard/apikeys">Get API Key</a> ·
  <a href="https://beatapi.io/SKILL.md">Agent SKILL.md</a>
</p>

# BeatAPI Agent Skills

Use one BeatAPI key for LLMs, video, image and audio generation, social media research, web search and SEO. Each `SKILL.md` shows **Claude Code, Cursor, Codex and OpenClaw** how to check inputs and prices before running a task.

```sh
npx skills add BeatAPI/beatapi-skill --full-depth --skill 'beatapi-*'
```

| Skill | Use it for | Try asking |
| --- | --- | --- |
| [beatapi-core](skills/beatapi-core/SKILL.md) | Single model or data calls | “Which pages bring my competitor the most search traffic?” |
| [beatapi-build](skills/beatapi-build/SKILL.md) | TypeScript, Next.js and Python integrations | “Add a video generation job to my Next.js app that survives a worker restart.” |
| [beatapi-workflows](skills/beatapi-workflows/SKILL.md) | Product ads, competitor reports and character storyboards | “Turn this product page into a vertical ad with three shots.” |
| [beatapi-video](skills/beatapi-video/SKILL.md) | Music Video, Ecommerce Video, Effects, Video Analysis, Realtime and legacy task recovery | “Show me the storyboard for my BeatAPI music video so I can reorder the shots.” |

The command selects all four folders under `skills/`. The standalone [root skill](SKILL.md) remains available for hosts that load a single file.

## Connect BeatAPI

[Get an API key](https://beatapi.io/dashboard/apikeys) and choose one connection.

- **Hosted MCP** for quick lookups. Connect `https://beatapi.io/mcp` and set bearer authentication in your host’s secret store.
- **CLI** for larger results and local files. Run `npm i -g beatapi && beatapi auth login` in your terminal. Use `BEATAPI_API_KEY` for servers and CI.

## From data to a finished clip

**Social Media & Web Data API.** Read a product page, compare recent public posts on X, TikTok, YouTube, Xiaohongshu and Douyin, then turn the strongest opening into a [shot list](skills/beatapi-workflows/references/product-ad.md).

**AI video, image and audio model APIs.** Explore [Nano Banana 3](https://beatapi.io/nano-banana-3-api) for storyboard frames and compare [Muse Video 2](https://beatapi.io/muse-video-2-api) with [Seedance 2.6](https://beatapi.io/seedance-2.6-api) for motion. Use the [API docs](https://beatapi.io/docs) to add narration or connect the finished workflow to your app.

Search → Inspect → Run works across both. Try `beatapi capabilities search --query 'image to video' --kind model`, then `beatapi capabilities inspect <reference>` using a returned reference. Check [live pricing](https://api.beatapi.io/v1/pricing) before authorizing a run.

## Also available on

- **RapidAPI** · [Image Suite](https://rapidapi.com/kh844257437/api/ai-image-generator-editor-api-nano-banana-3-flux-mj) · [Video Suite](https://rapidapi.com/kh844257437/api/ai-video-generator-api-seedance-2-5-veo-3-1-kling-4-5) · [Veo 3.1](https://rapidapi.com/kh844257437/api/veo-3-1-api-ai-text-image-to-video-8s-native-audio)
- **Apify** · [Nano Banana 3](https://apify.com/beatapi/beatapi-nano-banana-3) · [Seedream 5.5](https://apify.com/beatapi/beatapi-seedream-5-5)

[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [MIT license](LICENSE)
