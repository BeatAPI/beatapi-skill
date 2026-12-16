# Recipe: a song with Google Lyria

For Lyria, Google's music model or Flow Music, search `lyria`: `model:lyria-4` (newest: it plans the song's sections and length itself, and can remake a song in a new style or language or start from the user's own instrumental), `model:lyria-3.5` (when the user wants a set length) or `model:lyria-3-pro`. Full reference: <https://docs.beatapi.io/audio-api/lyria>. Lyria is a beta served through a third-party route; a failed task is not billed.

Lyria has its own fields; Suno's (`custom_mode`, `style`, `persona_id` and the rest) are refused. Prices per call: Lyria 4 `generate`, `extend`, `replace_section` and `cover` $0.08, `upload` $0.01; Lyria 3.5 and 3 Pro songs $0.07; `lyrics` $0.02. Each song action returns one track: an M4A in `data.output.url`, plus a WAV and cover art in `data.output.media`.

Write a song from a description, lyrics, or both; `bpm`, `seed` and `title` are optional. Lyria 4 decides the length and may add sections (a pre-chorus, a bridge) around the lyrics; it takes no `duration`:

```json
{"reference":"model:lyria-4","input":{"model":"lyria-4","prompt":"Mandopop ballad, warm female vocal, acoustic guitar","lyrics":"[Verse]\nThe night wind runs down the alley\n[Chorus]\nWe sing until the morning","bpm":80}}
```

When the user needs a length, use `model:lyria-3.5` with `duration` (1-240 seconds). It guides the model rather than binds it: full lyrics land close to it, a line or two may be written out into a longer song.

Work on a Lyria song of the same account: `source_task_id` names it (a Suno task is refused) and `prompt` says what to do. `extend` continues from `continue_at` (seconds) for `duration` more (at most 164); `replace_section` rewrites `section_start` to `section_end`; on Lyria 4, `cover` remakes the whole song in a new style, or sings its lyrics in another language on the same melody:

```json
{"reference":"model:lyria-4","input":{"model":"lyria-4","action":"cover","source_task_id":"<task id>","prompt":"Translate the lyrics into Spanish while keeping the same melody"}}
```

Start from the user's own instrumental (Lyria 4 only; vocals in uploads are not supported): `upload` a public HTTPS `audio_url`. The finished upload has no files; name it in `source_task_id` of an `extend` (for example `continue_at` 0 and "Add a warm female vocal over the whole track"), a `replace_section` or a `cover`:

```json
{"reference":"model:lyria-4","input":{"model":"lyria-4","action":"upload","audio_url":"https://example.com/instrumental.mp3"}}
```

Write lyrics only (no audio; the lyrics and a style description are in `data.output.data`):

```json
{"reference":"model:lyria-4","input":{"model":"lyria-4","action":"lyrics","prompt":"A Mandarin pop song about a summer day by the sea"}}
```

Poll and deliver as in the Suno recipe (<https://beatapi.io/skill-refs/recipes/music-song.md>): a link, the title and the lyrics, never a task id. Files stay available for at least 72 hours.
