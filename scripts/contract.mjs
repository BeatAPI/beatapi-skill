import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const bundled = resolve(root, "contract/beatapi.openapi.yaml");
const video = resolve(root, "skills/beatapi-video/references/beatapi.openapi.yaml");
const lockPath = resolve(root, "contract/contract.lock.json");
const source = process.env.BEATAPI_OPENAPI_SOURCE;

function fingerprint(content) {
  const version = content.toString("utf8").match(/^info:\s*$[\s\S]*?^  version:\s*['"]?([^'"\n]+)['"]?\s*$/m);
  if (!version) throw new Error("Missing OpenAPI info.version");
  return {
    openapiVersion: version[1].trim(),
    sha256: createHash("sha256").update(content).digest("hex"),
  };
}

function sourceRef() {
  try {
    return execFileSync("git", ["-C", dirname(resolve(source)), "rev-parse", "HEAD"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return process.env.BEATAPI_OPENAPI_REF || "unknown";
  }
}

function syncContract() {
  if (!source) throw new Error("Set BEATAPI_OPENAPI_SOURCE to the reviewed upstream YAML file.");
  const content = readFileSync(source);
  const lock = {
    source: "https://github.com/BeatAPI/beatapi-examples",
    ref: sourceRef(),
    ...fingerprint(content),
  };
  for (const path of [bundled, video]) {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, content);
  }
  writeFileSync(lockPath, JSON.stringify(lock, null, 2) + "\n");
}

export function checkContract() {
  const content = readFileSync(bundled);
  const lock = JSON.parse(readFileSync(lockPath, "utf8"));
  const { sha256, openapiVersion } = fingerprint(content);
  if (lock.sha256 !== sha256) throw new Error(`Contract lock mismatch: expected ${lock.sha256}, received ${sha256}`);
  if (lock.openapiVersion !== openapiVersion) throw new Error("OpenAPI version mismatch");
  if (!readFileSync(video).equals(content)) throw new Error("Video skill contract has drifted");
  if (source && !readFileSync(source).equals(content)) throw new Error(`Contract differs from ${source}`);
  return content.toString("utf8");
}

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--write")) syncContract();
  checkContract();
  console.log("BeatAPI OpenAPI contract verified.");
}
