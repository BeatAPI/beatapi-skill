# Durable image and video jobs

Persist one row per approved operation. Uniquely constrain (owner, operation ID)
and lock it while claiming the job. Store the exact serialized request, path,
a fresh UUID for `Idempotency-Key`, attempt time and any returned task ID.
Never derive the key solely from a prompt. Different jobs may share a prompt.

1. Check the selected task schema, price including reference surcharges, user
   authorization, balance and concurrency. Validate public HTTPS inputs.
2. Call `submit` once with the persisted key and JSON string. Immediately save
   the returned task including `id` and `poll_after_seconds` before waiting.
3. Call `wait` with that task in a worker. Return a local job handle from
   short-lived HTTP handlers. Resume with the saved task on worker restart.
   Only poll `GET /v1/tasks/{task_id}` once an ID exists.
4. Stop at failure, a decision state, unknown state or the poll limit.
   A timeout leaves the job pending. Check `data.error` even on HTTP 200.
   On success verify the asset from `output.url` and any `output.media[]`
   before delivering. Record settled usage separately from the reservation.

## Recover without another charge

- Capture safe request IDs and status codes. Avoid raw SDK errors, request
  headers, payloads and signed URLs in logs.
- If `error.retryable` is false, correct the cause first. For 409 reconcile
  the stored path, body and in-flight operation. Never rotate keys to bypass a
  conflict. For 429 honor `Retry-After` or `error.retry_after_seconds`.
- With explicit retryability or a lost start response, reconcile first. If
  necessary replay the **same path, body and key** once with backoff inside
  the documented idempotency window. If uncertain or expired, stop for review.
  Never auto-resubmit terminal failures or timed-out synchronous text calls.

Example worker sequence after validation and authorization (application
storage functions are illustrative).

```ts
const task = job.task ?? await submit(job.kind, job.json, job.key)
await storeTask(job.id, task)
const url = await wait(task)
await storeResult(job.id, url)
```
