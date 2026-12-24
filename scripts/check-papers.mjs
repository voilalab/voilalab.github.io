#!/usr/bin/env node
// Validates paper metadata across assets/ref.bib and _data/papers.yml.
//
// For every rendered entry in assets/ref.bib (article, inproceedings, report,
// misc, phdthesis; excluding `keywords = {nonheavy}`), checks that it has:
//   1. A non-empty `abstract` in assets/ref.bib
//   2. A paper link (`doi` or valid `http(s)` `url`) in assets/ref.bib
//   3. A `code` entry in _data/papers.yml: either a valid `http(s)` URL or `None`
//
// Also flags duplicate citation keys in assets/ref.bib and orphan keys in
// _data/papers.yml that do not exist in assets/ref.bib.
//
// Usage:
//   node scripts/check-papers.mjs
//   npm run papers:check

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { parseBibtex } from "./lib/bibtex.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const bibArg = args.indexOf("--bib");
const papersArg = args.indexOf("--papers");
const BIB_PATH = bibArg >= 0 ? path.resolve(args[bibArg + 1]) : path.join(ROOT, "assets", "ref.bib");
const PAPERS_PATH = papersArg >= 0 ? path.resolve(args[papersArg + 1]) : path.join(ROOT, "_data", "papers.yml");

const RENDERED_TYPES = new Set(["article", "inproceedings", "report", "misc", "phdthesis"]);

function isHttpUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function isNoneSentinel(value) {
  return typeof value === "string" && value.trim().toLowerCase() === "none";
}

const bibSource = fs.readFileSync(BIB_PATH, "utf8");
const entries = parseBibtex(bibSource);
const papers = YAML.parse(fs.readFileSync(PAPERS_PATH, "utf8")) ?? {};

const issues = [];
const seenKeys = new Map();

for (const entry of entries) {
  if (seenKeys.has(entry.key)) {
    issues.push({
      key: entry.key,
      line: entry.line,
      problems: [`duplicate BibTeX key (first seen on line ${seenKeys.get(entry.key)})`],
    });
    continue;
  }
  seenKeys.set(entry.key, entry.line);

  if (!RENDERED_TYPES.has(entry.type)) continue;
  if ((entry.fields.keywords ?? "").trim().toLowerCase() === "nonheavy") continue;

  const problems = [];

  // 1. Abstract
  const abstract = (entry.fields.abstract ?? "").trim();
  if (!abstract) {
    problems.push("missing `abstract` in assets/ref.bib");
  }

  // 2. Paper URL (doi or url, matching _layouts/bibtemplate.html)
  const doi = (entry.fields.doi ?? "").trim();
  const url = (entry.fields.url ?? "").trim();
  if (!doi && !url) {
    problems.push("missing `url` (or `doi`) in assets/ref.bib");
  } else if (url && !isHttpUrl(url)) {
    problems.push(`invalid \`url\` in assets/ref.bib ("${url}")`);
  }

  // 3. Code link (or explicit `code: None`) in _data/papers.yml
  const meta = papers[entry.key];
  const code = meta && typeof meta === "object" ? meta.code : undefined;
  if (code === undefined || code === null || String(code).trim() === "") {
    problems.push("missing `code` in _data/papers.yml (set repo URL or `code: None`)");
  } else if (!isNoneSentinel(code) && !isHttpUrl(code)) {
    problems.push(`invalid \`code\` in _data/papers.yml ("${code}"; expected http(s) URL or \`None\`)`);
  }

  if (problems.length > 0) {
    issues.push({ key: entry.key, line: entry.line, problems });
  }
}

// Check for orphan keys in _data/papers.yml
for (const key of Object.keys(papers)) {
  if (!seenKeys.has(key)) {
    issues.push({
      key,
      line: null,
      problems: ["present in _data/papers.yml but not found in assets/ref.bib"],
    });
  }
}

if (issues.length > 0) {
  console.error(`Paper metadata check failed (${issues.length} ${issues.length === 1 ? "entry" : "entries"}):\n`);
  for (const item of issues) {
    const loc = item.line ? `assets/ref.bib:${item.line}` : "_data/papers.yml";
    console.error(`  ${item.key} (${loc})`);
    for (const problem of item.problems) {
      console.error(`    - ${problem}`);
    }
  }
  console.error("\nFix the issues above (or set `code: None` in _data/papers.yml if no public code exists).");
  process.exit(1);
}

console.log(`Paper metadata check passed (${entries.length} BibTeX entries validated).`);
