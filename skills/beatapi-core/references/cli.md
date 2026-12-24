# Keep large results out of the conversation

Check `beatapi --help` for the flags below. Use `beatapi auth status` and
`beatapi usage` before paid work. For missing credentials the user can run
`beatapi auth login` privately. Use a fresh, private directory for each job.

```sh
umask 077
job=$(mktemp -d) || exit 1
beatapi capabilities search --query 'video model' --kind model --limit 3
# Set ref to one returned reference.
beatapi capabilities inspect "$ref" --output "$job/schema.json" >/dev/null
```

Prepare `input.json` in that directory using only the inspected input fields,
without the Run wrapper. Upload only authorized files with `beatapi files upload`
and use the returned HTTPS URLs. Record a UUID as `job_key` alongside the
immutable input. After authorization, submit once.

```sh
beatapi capabilities run "$ref" --file "$job/input.json" \
  --idempotency-key "$job_key" --output "$job/start.json" >/dev/null
```

CLI 0.4.0 also prints JSON to stdout. `--output` creates a new JSON file and
refuses overwrites **after** the API call. A write error does not prove a
failed start. Recover the original task before considering any retry.

Read just the returned ID and polling hint. After the indicated wait, check
once per interval using a fresh filename each time, stopping after 30 checks.

```sh
beatapi capabilities status "$ref" "$task_id" --output "$job/status-1.json" >/dev/null
```

Stop at `failed`, unknown states or user decisions (`requires_action`,
`storyboard_ready`). On success check `output.url` or `output.media[]`.
`--output` saves metadata. To keep the actual media, download only the
verified public HTTPS asset to a fresh file without forwarding BeatAPI auth.
Check type, size and playback before returning its path.

For synchronous research use the same Run command, optionally adding
`--view preview --max-items 3`. For a trimmed response use the returned
`request_id` and observed fields before paying for another query.

```sh
beatapi capabilities result "$ref" "$request_id" \
  --fields '["items[].title"]' --output "$job/titles.json" >/dev/null
```
