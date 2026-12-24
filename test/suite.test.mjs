import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const read = path => readFileSync(path, "utf8");
const skills = join(root, "skills");
const names = readdirSync(skills, { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
const readme = read(join(root, "README.md"));

test("all four install targets are listed in the README", () => {
  assert.deepEqual(names, ["beatapi-build", "beatapi-core", "beatapi-video", "beatapi-workflows"]);
  for (const name of names) assert.ok(readme.includes(`(skills/${name}/SKILL.md)`), name);
});

// The release format uses a strict YAML subset with two plain string scalars.
function validateHeader(text, name) {
  const header = text.match(/^---\nname: ([a-z0-9]+(?:-[a-z0-9]+)*)\ndescription: (Use when [^\n]+)\n---\n\n# /);
  assert.ok(header, `${name}: expected name, single-line trigger description and title`);
  assert.equal(header[1], name);
  assert.ok(name.length <= 64 && header[2].length <= 1024, name);
  assert.doesNotMatch(header[2], /:(?:\s|$)|\s#|[<>]/, name);
}

const credential = /\b(?:sk[-_][\w-]{12,}|gh[opsu]_[\w-]{20,}|npm_[\w-]{20,}|Bearer\s+[\w.-]{16,}|(?:BEATAPI_API_KEY|api[_-]?key)["']?\s*[:=]\s*["']?[\w-]{16,})/i;
function scan(path, text) {
  // Only the locked OpenAPI snapshot contains these two documented placeholders.
  if (path === join(skills, "beatapi-video/references/beatapi.openapi.yaml")) {
    text = text.replace(/sk-[A-Za-z0-9]{4}ExampleFullKey(?:ShownOnlyInThisResponse)?$/gm, "");
  }
  // Avoid emitting the matching text (which may itself be sensitive).
  assert.ok(!credential.test(text), `Potential credential in ${path}`);
  assert.ok(!/\bdocs\.beatapi\.io\b/i.test(text), `Obsolete documentation host in ${path}`);
  for (const [url] of text.matchAll(/https:\/\/beatapi\.io\/skill(?:\.md)?(?![\w-])/gi))
    assert.equal(url, "https://beatapi.io/SKILL.md", path);
}

const slug = title => title.toLowerCase().replace(/[^\p{L}\p{N}_\s-]/gu, "").trim().replace(/\s+/g, "-");
const urls = new Set();
function checkLinks(path, text, base) {
  for (const [, markdown, html, auto] of text.matchAll(/\]\(([^)]+)\)|(?:src|href)="([^"]+)"|<(https:\/\/[^>\s]+)>/g)) {
    const link = markdown ?? html ?? auto;
    if (link.startsWith("https://")) {
      assert.ok(new URL(link).hostname);
      urls.add(link);
      continue;
    }
    const [file, fragment] = link.split("#");
    const target = file ? resolve(dirname(path), decodeURIComponent(file)) : path;
    assert.ok(!relative(base, target).startsWith(".."), `${path} links outside its bundle`);
    const info = statSync(target);
    assert.ok(info.isFile() || info.isDirectory(), target);
    if (fragment) {
      const headings = [...read(target).matchAll(/^#+ (.+)$/gm)];
      assert.ok(headings.some(([, title]) => slug(title) === decodeURIComponent(fragment)), link);
    }
  }
}

test("README links resolve to local files or HTTPS resources", () => {
  assert.equal(slug("Setup:  CLI, MCP & SDK!"), "setup-cli-mcp-sdk");
  for (const path of ["README.md", "SKILL.md", "CONTRIBUTING.md", "CHANGELOG.md", "package.json", "docs/submission-checklist.md"])
    scan(path, read(join(root, path)));
  checkLinks(join(root, "README.md"), readme, root);
});

for (const name of names) {
  test(`${name} has valid frontmatter, self-contained links and safe files`, () => {
    const dir = join(skills, name);
    const entry = read(join(dir, "SKILL.md"));
    validateHeader(entry, name);
    for (const [, asset] of entry.matchAll(/`(assets\/[^`]+)`/g)) assert.ok(statSync(join(dir, asset)).isFile());
    const files = readdirSync(dir, { recursive: true, withFileTypes: true });
    for (const file of files) {
      assert.ok(!file.isSymbolicLink(), file.name);
      if (!file.isFile()) continue;
      const path = join(file.parentPath, file.name);
      const text = read(path);
      scan(path, text);
      if (path.endsWith(".md")) {
        checkLinks(path, text, dir);
        for (const [, json] of text.matchAll(/```json\n([\s\S]*?)\n```/g)) JSON.parse(json);
      }
      if (name === "beatapi-video") continue; // legacy release has its own size and mirror checks
      assert.ok(Buffer.byteLength(text) <= 4500, path);
      const resource = relative(dir, path).replaceAll("\\", "/");
      if (resource.startsWith("references/")) assert.ok(entry.includes(`(${resource})`), path);
    }
  });
}

if (process.env.CHECK_SKILL_LINKS === "1") {
  test("external links return HTTP success", async t => {
    const links = [...urls];
    assert.ok(links.length);
    for (let i = 0; i < links.length; i += 4) {
      await Promise.all(links.slice(i, i + 4).map(async url => {
        const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
        await response.body?.cancel();
        assert.ok(response.ok, `${url} returned ${response.status}`);
      }));
    }
    t.diagnostic(`Checked ${links.length} external links`);
  });
}

test("guardrails reject malformed metadata and synthetic credentials", () => {
  const valid = read(join(skills, "beatapi-core/SKILL.md"));
  assert.throws(() => validateHeader(valid.replace("Use when", "Use when: "), "beatapi-core"));
  assert.throws(() => validateHeader(valid, "other-name"));
  for (const prefix of ["sk-", "sk_live_", "Bearer ", "BEATAPI_API_KEY="]) {
    assert.throws(() => scan("fixture", prefix + "x".repeat(24)), /Potential credential/);
  }
});
