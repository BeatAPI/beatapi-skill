# Multi-reference character → storyboard → final cut

1. Confirm usage rights and permission to upload. Label a small reference
   set by role, such as A for face, B for wardrobe and C for prop. Keep
   original order and store approved HTTPS URLs privately. For local inputs
   use `beatapi files upload` only on selected files.
2. Write a continuity sheet with fixed traits and a shot list. Inspect a
   multi-image model for supported count, aspect ratio and image field.
   See [Nano Banana 3](https://beatapi.io/nano-banana-3-api) for image examples.
   Test one still before generating the other storyboard frames.

| Shot | Fixed details | Movement and end frame |
| --- | --- | --- |
| S1 wide | Copper curls, green coat, brass compass | Walk right and stop at the gate |
| S2 close | Same coat and compass in left hand | Begin at gate and lift compass |

Example prompt for S2:

> Match the hair and face in A, coat in B and compass in C. Keep the compass
> in the left hand. From the same gate, lift it toward camera. Maintain soft
> light from frame left. End on the dial.

3. Compare the proof against all originals. Check face, silhouette, hands,
   wardrobe, prop scale and screen direction. Record the approved frame,
   exact prompt and reference order. Keep original anchors for every shot
   to avoid accumulating drift.
4. Search and inspect a video model for multi-reference or first-frame
   animation. Use `reference_images` only if supported. Map A/B/C to the
   model's actual positional syntax. For first-frame mode use the approved
   still in the documented frame field. Do not combine incompatible modes.
   Match ratio, resolution and frame rate across shots at export.
5. Render one short motion test. Compare first, middle and last frames with
   the sheet and adjoining shot. On drift, pause and propose a targeted
   correction with its incremental cost. Keep accepted shots. A changed
   prompt or input requires a new authorized job and idempotency key.
6. Assemble verified clips in shot order in the local editor. Trim duplicate
   boundary frames. Review every cut and play the export from start to end.
   Deliver the final file, contact sheet and shot manifest (ID, settings,
   task, status, cost). If only clips exist, say which assembly step remains.
