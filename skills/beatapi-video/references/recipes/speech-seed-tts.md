# Recipe: read text aloud with Seed TTS 3.0

For 语音合成, 文字转语音, 配音, 朗读, TTS, a voiceover or narration, search `tts` or `语音合成`: `model:seed-tts-3.0`, ByteDance's text-to-speech model. Full reference with all 520 voices: <https://docs.beatapi.io/audio-api/seed-tts-3>. It is a beta served through a third-party route; a failed task is not billed.

It is speech, not music: no `action`, no follow-ups, and the music fields (`lyrics`, `style`, `source_task_id` and the rest) are refused. Each call returns one MP3 in `data.output.url`.

The price counts the characters of `prompt`: $30.88 per 1M Chinese characters and $20.96 per 1M other characters (letters, digits, spaces and all punctuation, Chinese full-width punctuation included). 500 Chinese characters cost about $0.0154. `voice_instruction` is not billed. Inspect shows the live price rows.

```json
{"reference":"model:seed-tts-3.0","input":{"model":"seed-tts-3.0","prompt":"欢迎收听今天的节目。","voice":"tina_zh","voice_instruction":"温暖、不紧不慢"}}
```

Fields:

- `prompt`: required, the text read aloud, 1-10000 characters.
- `voice`: default `stokie_en`; Inspect lists all 520 in the input schema.
- `voice_instruction`: tone, emotion and pace in plain words, up to 1000 characters; it is not read aloud.
- `language`: one of 119 codes, detected from the text when left out. `yue` is Cantonese; `zh-CN-x-sichuan` and the other `zh-CN-x-…` codes read Chinese in a regional accent.
- `speed` and `volume`: 0.5-2, 1 is normal. `pitch`: -12 to 12 semitones.
- `sample_rate`: 8000, 16000, 22050, 24000, 32000, 44100 or 48000 Hz; default 24000.

Pick a voice whose suffix, the voice's own language, matches the text: Chinese `tina_zh`, `sun_wukong_zh`, `pigsy_zh`; English `ryan_en`, `owen_en`; Japanese `kenta_ja`; Korean `jiwoo_ko`; Spanish `lucia_es`, `diego_es_mx`; Portuguese `camila_pt_br`; French `camille_fr`; German `stella_de`.

One call reads at most 10000 characters. For a longer text, split it at sentence ends and run one task per part, in order.

Poll and deliver as in the music recipe (<https://beatapi.io/skill-refs/recipes/music-song.md>): give the user the MP3 link, never a task id. Files stay available for at least 72 hours.
