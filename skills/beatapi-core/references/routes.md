# Search by intent

| Requested result | Search query | Check before Run |
| --- | --- | --- |
| LLM answer | `text model` | Put the prompt in `input.input` and read `output_text` |
| Still or clip | `image model`, `video model` | Required model field, reference vs first frame, duration, ratio |
| Audio | `speech synthesis` | Language, voice, character limits and output type |
| Public posts | `twitter user tweets`, `TikTok user posts`, `YouTube channel videos`, `小红书 搜索笔记`, `抖音 用户作品` | Inspect profile and posts separately. Keep IDs and cursors platform-specific |
| Web | `web search`, `web read` | Search for URLs then read the page before citing it. Check truncation |
| SEO | `SEO ranked keywords`, `SEO top pages` | Use a bare domain and requested country. Label estimates and missing data |

## Example MCP exchange

Use this reference only if returned by Search and validated by Inspect.

```text
capabilities_search({"query":"小红书 搜索笔记","kind":"data"})
capabilities_inspect({"reference":"data:xiaohongshu.app_v2.search_notes"})
```

For an authorized single page, use the following Run shape.

```json
{"reference":"data:xiaohongshu.app_v2.search_notes","input":{"keyword":"AI 视频"},"view":"preview","max_items":3}
```

Read `items` and `items_total`. Preview limits context, not billing. Check for
platform errors even on HTTP 200. Cite original posts and report `usage.price_usd`
when present. For a stored result follow its `next` call before requesting a
new page. For Web use `web_search` or `web_read` if available, or the equivalent
inspected capability once. Never run both for the same lookup.
