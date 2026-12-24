import { cpSync, lstatSync, readFileSync, writeFileSync } from "node:fs";

const root = new URL("../", import.meta.url);
const bundle = new URL("skills/beatapi-video/references/", root);
const index = readFileSync(new URL("SKILL.md", root), "utf8");
const body = index.replace(/^---\n[\s\S]*?\n---\n\n?/, "");
if (!body.startsWith("# ")) throw new Error("Invalid public skill index");
cpSync(new URL("references/", root), bundle, {
  recursive: true,
  filter: path => lstatSync(path).isDirectory() || path.endsWith(".md"),
});
writeFileSync(new URL("current.md", bundle), body);
