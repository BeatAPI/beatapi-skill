# Read-only competitor radar

Set the brand, public account links, market, time zone, date range and
maximum pages before spending. No likes, comments, follows, messages or
posting. Search each platform for profile and post actions separately.
Inspect these candidates again before use.

| Platform | Profile lookup | Posts input | Next page |
| --- | --- | --- | --- |
| X | `data:twitter.user_info` | `data:twitter.user_tweets` with `userName` or `userId` | `next_cursor` → `cursor` |
| TikTok | `data:tiktok.web.fetch_user_profile` | `data:tiktok.web.fetch_user_post` with `secUid` | `cursor` |
| YouTube | `data:youtube.web.get_channel_id` | `data:youtube.web_v2.get_channel_videos` with `channel_id` | `continuation_token` |
| 小红书 | `data:xiaohongshu.app_v2.get_user_info` | `data:xiaohongshu.app_v2.get_user_posted_notes` with `user_id` | `cursor` |
| 抖音 | `data:douyin.web.handler_user_profile_v4` | `data:douyin.app.v3.fetch_user_post_videos` with `sec_user_id` | `max_cursor` |

Match the profile to the brand before collecting. For YouTube Shorts inspect
a separate Shorts action. Try one authorized preview first, for example:

```json
{"reference":"data:twitter.user_tweets","input":{"userName":"<verified handle>"},"view":"preview","max_items":3}
```

Check platform errors inside successful HTTP responses. Read the stored
result if trimmed. Continue only to the agreed date or page cap. Stop on
missing or repeated cursors. Deduplicate by platform and post ID. Mark
private, missing and partial samples and never infer zeros.

Record account, post URL, published and collected times, format, opening,
views, likes, comments, shares and saves where present. Compare posts of
similar age and format **within each account**. Example with observed views
of 200, 300 and 900: median 300, strongest post 3× median. Report sample
size. Skip ratios for zero or missing baselines. Never pool platform views.

Return one row per platform with coverage, median, standout link and cost.
For each breakout separate observed hook, demonstration and call to action
from a hypothesis and one test. If only metadata was available, label that
limit. Never infer sales or unseen footage from engagement.
