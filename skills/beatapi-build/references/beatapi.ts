// Server only. Call after validation, budget checks and authorization.
import OpenAI from "openai";

const baseURL = "https://api.beatapi.io/v1";

function apiKey() {
  const value = process.env.BEATAPI_API_KEY;
  if (!value) throw new Error("Missing server credential");
  return value;
}

export async function text(model: string, prompt: string) {
  const client = new OpenAI({ baseURL, apiKey: apiKey(), maxRetries: 0, timeout: 30000 });
  const result = await client.chat.completions.create({
    model, messages: [{ role: "user", content: prompt }], stream: false,
  });
  const content = result.choices[0]?.message.content;
  if (!content) throw new Error("Missing text");
  return content;
}

type Task = {
  id: string;
  status: string;
  poll_after_seconds?: number;
  output?: { url?: string };
  error?: { code?: string; retryable?: boolean };
};

async function request(path: string, body?: string, key?: string): Promise<Task> {
  const response = await fetch(baseURL + path, {
    method: body === undefined ? "GET" : "POST", body,
    headers: {
      Authorization: `Bearer ${apiKey()}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
      ...(key ? { "Idempotency-Key": key } : {}),
    },
    cache: "no-store", redirect: "error", signal: AbortSignal.timeout(30000),
  });
  const json = await response.json().catch(() => null);
  if (!response.ok) {
    throw Object.assign(new Error(`BeatAPI HTTP ${response.status}`), {
      retryable: json?.error?.retryable === true,
      retryAfter: json?.error?.retry_after_seconds ?? response.headers.get("Retry-After"),
      requestId: json?.error?.request_id,
    });
  }
  const task = json?.data;
  if (!task?.id || !task.status) throw new Error("Invalid task response");
  return task;
}

export function submit(kind: "images" | "videos", json: string, key: string) {
  if (!key.trim() || !json) throw new Error("Missing job key or body");
  return request(`/${kind}/tasks`, json, key);
}

export async function wait(task: Task) {
  for (let polls = 0; ; polls++) {
    if (task.status === "succeeded" && task.output?.url?.startsWith("https://"))
      return task.output.url;
    if (!["queued", "processing"].includes(task.status))
      throw new Error(`Check task ${task.id}: ${task.error?.code ?? task.status}`);
    if (polls >= 30) throw new Error(`Resume task ${task.id}`);
    const delay = Math.max(1, task.poll_after_seconds ?? 10);
    await new Promise(resolve => setTimeout(resolve, delay * 1000));
    task = await request(`/tasks/${encodeURIComponent(task.id)}`);
  }
}
