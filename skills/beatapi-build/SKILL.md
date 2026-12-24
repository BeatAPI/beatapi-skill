---
name: beatapi-build
description: Use when writing or debugging a BeatAPI integration in TypeScript, Next.js or Python, including OpenAI SDK text calls and asynchronous media jobs.
---

# Build with BeatAPI

Write server code for the requested integration. A coding request authorizes
offline checks only. Require explicit authorization before a live paid test.

## Choose the contract

1. Use `capabilities_search` then `capabilities_inspect` to confirm support,
   schema, limits and pricing. Check [live pricing](https://api.beatapi.io/v1/pricing)
   and the [API docs](https://beatapi.io/docs) for the direct endpoint.
2. Text uses the OpenAI SDK with `baseURL: "https://api.beatapi.io/v1"`
   (Python `base_url`). Choose a supported chat ID from authenticated
   `GET /v1/models`, without the capability prefix. Disable automatic retries.
3. For image/video use the direct task body (`model`, `prompt` and validated
   model fields), without a `reference` or `input` wrapper. Follow the
   [job lifecycle](references/jobs.md) before connecting a queue.

## Copy only what you need

- [TypeScript](references/beatapi.ts) for Node.js with `npm install openai`.
- [Python](references/beatapi.py) with `python -m pip install openai httpx`.
- [Next.js Route Handler](references/route.ts) for a server-to-server text
  endpoint. Place it beside `beatapi.ts` in `app/api/beatapi/`. Configure a
  separate random `APP_SERVICE_TOKEN` for trusted callers and the verified
  `BEATAPI_TEXT_MODEL` on the server. Apply quotas and body limits upstream.
  After user approval send `{"prompt":"Summarize this brief","approveSpend":true}`
  with the service token as bearer auth. Only trusted servers may call this route.

Inject `BEATAPI_API_KEY` through server secrets only. Never ask for it in
chat, print it, commit it, use `NEXT_PUBLIC_` or pass secrets to browsers.
Keep SDK debug logging off. Authenticate callers, enforce per-user spending
limits and check job ownership before returning results.

Test with mocked responses first. Check missing auth, malformed inputs, HTTP
errors, duplicate delivery, polling timeout, failed tasks and missing output.
Never report a live integration verified from mocks alone.
