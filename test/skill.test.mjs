import assert from "node:assert/strict";
import { checkContract } from "../scripts/contract.mjs";
import { readFileSync } from "node:fs";
import test from "node:test";

const skillRoot = new URL("../skills/beatapi-video/", import.meta.url);

const read = path => readFileSync(new URL(path, skillRoot), "utf8");
const skill = read("SKILL.md");

test("video metadata and commands cover specialist workflows", () => {
  const yaml = read("agents/openai.yaml");
  assert.match(yaml, /short_description:\s*"[^"\n]{25,64}"/);
  assert.match(yaml, /default_prompt:\s*"Use \$beatapi-video\b/);
  assert.ok(skill.split("\n").length <= 500);
  const trigger = skill.split("\n")[2];
  assert.doesNotMatch(trigger, /social data|web search|SEO|text model/i);
  for (const topic of ["Music Video", "Ecommerce Video", "Effects", "Video Analysis", "Realtime", "beatapi_*"])
    assert.ok(trigger.includes(topic), topic);
  for (const command of [
    "capabilities_search", "capabilities_inspect", "capabilities_run", "capabilities result",
    "web_search", "web_read", "web_map", "web_research", "beatapi auth status",
    "beatapi workflows list", "beatapi usage", "beatapi files upload", "beatapi tasks wait",
    "beatapi music-video create --file", "beatapi ecommerce-video create --file",
  ]) assert.ok(skill.includes(command), command);
});

test("templates preserve automatic, manual, and ecommerce intent", () => {
  const asset = name => JSON.parse(read(`assets/${name}.json`));
  for (const name of ["image-generation", "video-generation", "effect-task", "webhook"]) asset(name);
  const auto = asset("music-video.auto");
  const manual = asset("music-video.manual");
  const ecommerce = asset("ecommerce-video");
  assert.equal(auto.compose_mode, "auto");
  assert.equal(manual.compose_mode, "manual");
  assert.equal(ecommerce.aspect_ratio, "9:16");
  assert.equal(ecommerce.duration, 15);
});

test("eval suite covers paid, read-only, manual, auth, and non-trigger cases", () => {
  const evals = JSON.parse(read("evals/evals.json"));
  assert.equal(evals.skill_name, "beatapi-video");
  assert.ok(evals.evals.length >= 8);
  for (const { prompt, expected_output, assertions } of evals.evals) {
    assert.ok(prompt && expected_output && Array.isArray(assertions) && assertions.length >= 3);
  }
  const prompts = evals.evals.map((evaluation) => evaluation.prompt).join("\n");

  assert.match(prompts, /Go ahead and create it/);
  assert.match(prompts, /review and choose the storyboard/);
  assert.match(prompts, /Don't create anything new/);
  assert.match(prompts, /not authenticated/);
  assert.match(prompts, /Trim the first 10 seconds/);
  assert.match(prompts, /explicitly asked for BeatAPI text/);
  assert.match(prompts, /Analyze this product-demo video/);
});

test("the bundled contract contains every operation named by the Skill", () => {
  const contract = checkContract();
  for (const operation of [
    "listWorkflows",
    "getUsage",
    "uploadFile",
    "createMusicVideoTask",
    "editMusicVideoShot",
    "getMusicVideoShotMedia",
    "composeMusicVideoTask",
    "createEcommerceVideoTask",
    "getTask",
    "listWebhookEndpoints",
    "createWebhookEndpoint",
    "getWebhookEndpoint",
    "updateWebhookEndpoint",
    "deleteWebhookEndpoint",
    "createRealtimeSession",
    "getRealtimeSession",
    "closeRealtimeSession",
    "listTextModels",
    "createTextResponse",
    "createImageGenerationTask",
    "createVideoGenerationTask",
    "listEffects",
    "getEffect",
    "createEffectTask",
    "createVideoAnalysisTask",
  ]) {
    assert.match(contract, new RegExp(`operationId: ${operation}\\b`));
  }
});

test("the Skill prefers bundled MCP tools and retains a CLI fallback", () => {
  const commandMap = read("references/api-workflows.md");

  assert.match(skill, /Prefer the bundled BeatAPI MCP tools/);
  assert.match(skill, /beatapi_check_setup/);
  assert.match(skill, /fall back to the official `beatapi` CLI/);
  assert.match(commandMap, /beatapi_create_music_video/);
  assert.match(commandMap, /Create webhook.*Not agent-exposed/);
  assert.match(commandMap, /Create Realtime session.*Not agent-exposed/);
  assert.doesNotMatch(commandMap, /beatapi webhooks create/);
  assert.doesNotMatch(commandMap, /beatapi realtime sessions create/);
  assert.match(commandMap, /beatapi_list_text_models/);
  assert.match(commandMap, /beatapi_create_text_response/);
  assert.match(commandMap, /beatapi_analyze_video/);
});

test("credential setup uses host configuration and never asks for a key in chat", () => {
  assert.match(skill, /Configure.*BEATAPI_API_KEY/i);
  assert.match(skill, /Never request a key in chat/i);
  assert.doesNotMatch(skill, /paste (?:the|your) (?:API )?key (?:here|into chat)/i);
});

test("text generation requires explicit BeatAPI intent", () => {
  assert.match(skill, /only when the user explicitly asks.*BeatAPI text/i);
  assert.match(skill, /beatapi_create_text_response/);
  assert.match(skill, /stream.*false/i);
});

test("realtime guidance protects the long-lived key and browser boundary", () => {
  const realtime = read("references/realtime-video.md");
  assert.match(realtime, /Never put\s+.*`sk_`.*browser/is);
  assert.match(realtime, /client_secret/);
  assert.match(realtime, /camera.*WebRTC/i);
  assert.match(realtime, /Idempotency-Key/);
});
