"""Server only. Call after validation, budget checks and authorization."""
import os
import time
from typing import Optional
from urllib.parse import quote

import httpx
from openai import OpenAI

BASE = "https://api.beatapi.io/v1"


def api_key():
    value = os.environ.get("BEATAPI_API_KEY")
    if not value:
        raise RuntimeError("Missing server credential")
    return value


def text(model, prompt):
    with OpenAI(base_url=BASE, api_key=api_key(), max_retries=0, timeout=30) as client:
        result = client.chat.completions.create(
            model=model, messages=[{"role": "user", "content": prompt}], stream=False
        )
        if not result.choices or not result.choices[0].message.content:
            raise RuntimeError("Missing text")
        return result.choices[0].message.content


class BeatAPIError(RuntimeError):
    def __init__(self, response, error):
        super().__init__(f"BeatAPI HTTP {response.status_code}")
        self.retryable = error.get("retryable") is True
        self.retry_after = error.get("retry_after_seconds")
        if self.retry_after is None:
            self.retry_after = response.headers.get("Retry-After")
        self.request_id = error.get("request_id")


def request(path: str, body: Optional[str] = None, key: Optional[str] = None):
    headers = {"Authorization": f"Bearer {api_key()}",
               "User-Agent": "BeatAPI-integration/1.0"}
    if body is not None:
        headers["Content-Type"] = "application/json"
    if key:
        headers["Idempotency-Key"] = key
    response = httpx.request("GET" if body is None else "POST", BASE + path,
                             headers=headers, content=body, timeout=30, follow_redirects=False)
    try:
        data = response.json()
    except ValueError:
        data = None
    if not isinstance(data, dict):
        data = {}
    if not response.is_success:
        error = data.get("error")
        raise BeatAPIError(response, error if isinstance(error, dict) else {})
    task = data.get("data")
    if not isinstance(task, dict) or not task.get("id") or not task.get("status"):
        raise RuntimeError("Invalid task response")
    return task


def submit(kind: str, body: str, key: str):
    if kind not in ("images", "videos") or not key.strip() or not isinstance(body, str) or not body:
        raise ValueError("Invalid job kind, key or body")
    return request(f"/{kind}/tasks", body, key)


def wait(task):
    for polls in range(31):
        if task["status"] == "succeeded":
            url = (task.get("output") or {}).get("url")
            if url and url.startswith("https://"):
                return url
            raise RuntimeError("Missing asset")
        if task["status"] not in ("queued", "processing"):
            raise RuntimeError(f"Check task {task['id']}: {task['status']}")
        if polls == 30:
            raise TimeoutError(f"Resume task {task['id']}")
        time.sleep(max(1, task.get("poll_after_seconds", 10)))
        task = request("/tasks/" + quote(task["id"], safe=""))
