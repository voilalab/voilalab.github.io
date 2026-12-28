#!/usr/bin/env node
// Notices when the lab's Google Doc changes, so _pages/docs.md can be updated.
//
//   node scripts/lab-docs.mjs pull             save the doc's current text
//   node scripts/lab-docs.mjs check            open, update or close the issue
//   node scripts/lab-docs.mjs check --dry-run  print what `check` would do
//
// The page is edited by hand, because it is formatted differently from the doc.
// scripts/lab-docs-source.md is the doc as it was when the page was last updated,
// and `check` compares the doc with that. The page's `source_url` says which doc.
// The doc has to stay viewable by anyone with the link.
//
// `check` needs GITHUB_TOKEN. It is run daily by .github/workflows/lab-docs-check.yml.

import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PAGE = "_pages/docs.md";
const SAVED = "scripts/lab-docs-source.md";
const LABEL = "lab-docs";
const ISSUE_TITLE = "The lab docs Google Doc has changed";
const MAX_DIFF = 50_000; // GitHub rejects issue bodies over 65,536 characters

const [command, ...flags] = process.argv.slice(2);
const dryRun = flags.includes("--dry-run");
const site = process.env.GITHUB_REPOSITORY ?? "voilalab/voilalab.github.io";
const token = process.env.GITHUB_TOKEN;

function sourceUrl() {
  const text = fs.readFileSync(path.join(ROOT, PAGE), "utf8");
  const match = text.match(/^---\n([\s\S]*?\n)---\n/);
  if (!match) throw new Error(`${PAGE} has no front matter`);
  return YAML.parse(match[1]).source_url;
}

function readSaved() {
  return fs.readFileSync(path.join(ROOT, SAVED), "utf8").trim();
}

async function fetchDoc(url) {
  const id = url?.match(/\/document\/d\/([\w-]+)/)?.[1];
  if (!id) throw new Error(`source_url in ${PAGE} is not a Google Doc link`);
  const response = await fetch(`https://docs.google.com/document/d/${id}/export?format=md`);
  const type = response.headers.get("content-type") ?? "";
  // A doc that is no longer public answers with an HTML sign-in page
  if (!response.ok || !/^text\/(x-)?markdown/.test(type)) {
    throw new Error(`Could not export the Google Doc (HTTP ${response.status}, ${type}). Is it still viewable by anyone with the link?`);
  }
  const markdown = await response.text();
  if (!/^# /m.test(markdown)) throw new Error("The exported doc has no top-level headings; refusing to use it");
  return markdown
    .replace(/\r\n/g, "\n")
    // Google escapes punctuation that means nothing in Markdown: https\://www\.example.com
    .replace(/\\([:.~!&@%=])/g, "$1")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function wordDiff(before, after) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "lab-docs-"));
  try {
    fs.writeFileSync(path.join(dir, "saved.md"), `${before}\n`);
    fs.writeFileSync(path.join(dir, "doc.md"), `${after}\n`);
    const args = ["diff", "--no-index", "--no-ext-diff", "--no-color", "--word-diff=plain", "-U0", "saved.md", "doc.md"];
    const result = spawnSync("git", args, { cwd: dir, encoding: "utf8" });
    if (result.status !== 1) throw new Error(`git diff failed: ${result.error?.message ?? result.stderr}`);
    const diff = result.stdout.slice(result.stdout.indexOf("@@")).trim();
    return diff.length > MAX_DIFF ? `${diff.slice(0, MAX_DIFF)}\n... (cut off here)` : diff;
  } finally {
    fs.rmSync(dir, { recursive: true });
  }
}

function issueBody(url, diff) {
  // The fence has to be longer than any run of backticks inside it
  const longest = Math.max(2, ...(diff.match(/`+/g) ?? []).map((run) => run.length));
  const fence = "`".repeat(longest + 1);
  return `The [Google Doc](${url}) has changed since the [docs page](https://voilalab.github.io/docs/) was last updated.

To update the page, make the same changes in \`${PAGE}\`, run \`npm run docs:pull\`, and open a PR with both. This issue closes itself after that is on \`main\`.

\`[-removed-]\` and \`{+added+}\` mark what is different:

${fence}text
${diff}
${fence}

<sub>Updated daily by \`.github/workflows/lab-docs-check.yml\`.</sub>`;
}

async function api(method, route, body) {
  const response = await fetch(`https://api.github.com/repos/${site}${route}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      Authorization: `Bearer ${token}`,
    },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) throw new Error(`${method} ${route}: HTTP ${response.status} ${await response.text()}`);
  return response.json();
}

// The label is how `check` finds its own issue again, so it has to exist first
async function ensureLabel() {
  try {
    await api("GET", `/labels/${LABEL}`);
  } catch {
    await api("POST", "/labels", { name: LABEL, color: "c0995e", description: "The lab docs Google Doc has changed" });
  }
}

async function pull() {
  const latest = await fetchDoc(sourceUrl());
  if (fs.existsSync(path.join(ROOT, SAVED)) && latest === readSaved()) return console.log("The Google Doc has not changed.");
  fs.writeFileSync(path.join(ROOT, SAVED), `${latest}\n`);
  console.log(`Saved the Google Doc to ${SAVED}. Make the same changes in ${PAGE}.`);
}

async function check() {
  if (!dryRun && !token) throw new Error("GITHUB_TOKEN is required unless --dry-run is passed");
  const url = sourceUrl();
  const saved = readSaved();
  const latest = await fetchDoc(url);
  const body = latest === saved ? null : issueBody(url, wordDiff(saved, latest));

  if (dryRun) {
    return console.log(body ? `[dry run] would open or update "${ISSUE_TITLE}":\n\n${body}` : "[dry run] up to date; would close the issue if one is open");
  }

  const open = await api("GET", `/issues?state=open&labels=${LABEL}&per_page=100`);
  const existing = open.find((issue) => issue.title === ISSUE_TITLE);
  if (body && existing) {
    await api("PATCH", `/issues/${existing.number}`, { body });
    console.log(`Updated #${existing.number}`);
  } else if (body) {
    await ensureLabel();
    const issue = await api("POST", "/issues", { title: ISSUE_TITLE, body, labels: [LABEL] });
    console.log(`Opened #${issue.number}`);
  } else if (existing) {
    await api("POST", `/issues/${existing.number}/comments`, { body: "The page is up to date with the Google Doc again. Closing." });
    await api("PATCH", `/issues/${existing.number}`, { state: "closed", state_reason: "completed" });
    console.log(`Closed #${existing.number}`);
  } else {
    console.log("Up to date.");
  }
}

const run = { pull, check }[command];
if (!run) {
  console.error("Usage: node scripts/lab-docs.mjs pull | check [--dry-run]");
  process.exit(1);
}
try {
  await run();
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
