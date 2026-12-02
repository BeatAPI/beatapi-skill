# Recipe: dialogue, sound effects, video soundtracks and dubbing with Seed Audio 1.5

For 音效, 对白, 配乐, 给视频配声音, 视频配音, 视频翻译, 分轨 or 人声分离, search `sound effects` or `视频配音`: `model:seed-audio-1.5`, ByteDance's audio model. Full reference: <https://docs.beatapi.io/audio-api/seed-audio-1-5>. It is a beta served through a third-party route; a failed task is not billed.

One model, four operations picked with `action` (default `generate`). Each action takes only its own fields; any other field is refused with 400. There are no follow-ups and no `source_task_id`.

| `action` | Required | Optional | Returns |
| --- | --- | --- | --- |
| `generate` | `prompt` | `audio_urls` (1-6 reference voices) or `image_url` (one scene image), not both; `output_format` | one track: dialogue, effects and music |
| `video_to_audio` | `prompt`, `video_url` | `audio_urls`, `output_format` | one track as long as the video |
| `video_dubbing` | `video_url`, `target_language` | `output_format` | the video's Chinese or English speech in another language |
| `separate` | `audio_url` | `prompt` (which tracks), `output_format` | tracks named `speaker`, `sfx`, `bgm` |

```json
{"reference":"model:seed-audio-1.5","input":{"model":"seed-audio-1.5","prompt":"A small cafe at night, rain on the windows, soft jazz. 00:00-00:03 Woman (tired): \"Another late shift.\" 00:03-00:06 Man (warm): \"Coffee is on me tonight.\""}}
```

Write the prompt so the task does not fail:

- `generate` and `video_to_audio` need the exact words to be spoken, in quotes: `A narrator says: "Welcome back."`. A prompt with only music or sound effects fails. Up to 10000 characters.
- Several lines go on a timeline: `00:02-00:05 Woman (surprised): "What are you doing here?"`.
- With `audio_urls`, say in the prompt which speaker uses which recording, in order.

Inputs, all HTTPS links:

- `audio_urls`: MP3 or WAV, each 2-30 s and at most 15 MB, 180 s in total.
- `image_url`: JPEG, PNG, WEBP, BMP, TIFF, GIF, HEIC or HEIF, under 10 MB, each side 300-6000 px, width/height 0.4-2.5.
- `video_url`: MP4 or MOV, 4-360 s, at most 200 MB, 12-60 fps. For `video_dubbing` the video's sound and picture must be the same length.
- `audio_url` (`separate`): MP3 or WAV, 2-360 s, at most 90 MB.
- `video_url` and `audio_url` are checked before the task starts: a video or recording that cannot be read, or is outside its limits, returns 400 and no task is made. Host files where byte-range requests work.
- `target_language`: zh, en, ja, ko, de, fr, pt-BR, pt-PT, es-ES, es-MX, it, ru, nl, pl, tr, sv, fi, da, cs, hu, el, ro, ar, hi, th, id, vi, ms, fil, no.
- `output_format`: `mp3` (default) or `wav`.

The price counts the seconds of audio returned (`separate`: all tracks together): `generate` $0.15 a minute, `video_to_audio` $0.90, `video_dubbing` $0.60, `separate` $0.05 per minute of tracks, all tracks together (about $0.15 per minute of input split into three tracks). A task holds the longest audio its action can return and settles on what it made: six minutes for `generate`, `video_to_audio` and `video_dubbing` ($0.90, $5.40, $3.60), 18 minutes of tracks for `separate` ($0.90). The balance must cover the hold. Inspect shows the live price rows.

A task takes about 10-25 seconds. Poll and deliver as in the music recipe (<https://beatapi.io/skill-refs/recipes/music-song.md>): give the user the audio links from `output.tracks[].audio_url` (with each track's `name` for `separate`), never a task id. Files stay available for at least 72 hours.
