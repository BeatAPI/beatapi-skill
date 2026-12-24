# Product URL → storyboard → short video

**Read one page.** Follow the [Web API docs](https://beatapi.io/docs).
Inspect `data:web.read` for `web_read` (REST
`POST /v1/web/read`). Use the user's public HTTPS product URL. Reject
credential-bearing URLs, local addresses and private networks.

```json
{"urls":["<product URL>"],"query":"Product name, materials, use, dimensions and limitations","max_chars":4000}
```

Check `failed`, `results[].content` and `truncated`. Make a sheet of
claim → supporting passage → URL. If blocked or ambiguous, request the
missing product facts. A product listing alone does not grant image rights.

**Plan a short ad.** Inspect a text model and estimate the script call.
Pass only the verified facts and approved audience to the LLM in `input.input`.
Example brief for a folding lamp, assuming the hinge is verified:

> Write three silent vertical shots. Show a crowded desk, a hand folding
> the lamp, then the cleared space. For each give duration, camera, motion,
> caption and supporting fact ID. Use only the supplied facts. Flag any gaps.

Read `output_text`. Reject unsupported benefits, invented discounts and
unverifiable comparisons. Match total duration to the requested slot.

**Render one proof.** Run `beatapi capabilities search --kind model --query 'image to video'`
or `capabilities_search` with the same intent. Inspect returned video models
for multi-image support, reference limits and compatible modes. Compare
tiers for the same duration, resolution and image count. For visual examples,
see [Muse Video 2](https://beatapi.io/muse-video-2-api) and
[Seedance 2.6](https://beatapi.io/seedance-2.6-api). Adapt this input to
the selected model’s live schema using only rights-cleared images.

```json
{"model":"<inspected model id>","task_type":"reference","reference_images":["<approved HTTPS image>"],"prompt":"Vertical close-up. A hand folds the lamp at its hinge. Keep the base, logo and color fixed.","aspect_ratio":"9:16","duration":4,"generate_audio":false}
```

Check the returned clip frame by frame for shape, logo and hinge motion.
If it passes, finish the remaining approved shots using the same references.
Cut in storyboard order, add verified captions in the editor and inspect
the exported file for duration, readability, aspect ratio and playback.
Return the ad, claim sheet and settled cost. Label a lone proof as a draft.
