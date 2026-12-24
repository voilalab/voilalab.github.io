#!/usr/bin/env node
// Checks Sara Fridovich-Keil's Semantic Scholar profile for papers missing from
// assets/ref.bib, and maintains a single GitHub issue listing them.
//
// Run daily by .github/workflows/semantic-scholar-check.yml.
//
// Usage:
//   GITHUB_TOKEN=... GITHUB_REPOSITORY=voilalab/voilalab.github.io node scripts/check-semantic-scholar.mjs
//   node scripts/check-semantic-scholar.mjs --dry-run [--author <id>]
//
// Optional environment variables:
//   SEMANTIC_SCHOLAR_AUTHOR_ID  Semantic Scholar author ID (default: 1405260934)
//   SEMANTIC_SCHOLAR_API_KEY    Optional S2 API key for dedicated rate limits

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { parseBibtex } from "./lib/bibtex.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BIB_PATH = path.join(ROOT, "assets", "ref.bib");
const IGNORE_PATH = path.join(ROOT, "_data", "scholar_ignore.yml");

const DEFAULT_AUTHOR_ID = "1405260934";
const LABEL = "missing-papers";
const ISSUE_TITLE = "Papers on Semantic Scholar missing from ref.bib";
const ASSIGNEES = ["bburns-ds"];
const S2_BASE = "https://api.semanticscholar.org/graph/v1";
const S2_FIELDS = "title,year,publicationDate,venue,url,externalIds,authors";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const authorIdx = args.indexOf("--author");
const authorId =
  (authorIdx >= 0 ? args[authorIdx + 1] : null) ??
  process.env.SEMANTIC_SCHOLAR_AUTHOR_ID ??
  DEFAULT_AUTHOR_ID;

const site = process.env.GITHUB_REPOSITORY ?? "voilalab/voilalab.github.io";
const githubToken = process.env.GITHUB_TOKEN;
const s2ApiKey = process.env.SEMANTIC_SCHOLAR_API_KEY;

if (!dryRun && !githubToken) {
  console.error("GITHUB_TOKEN is required unless --dry-run is passed");
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchS2Json(url) {
  const headers = {
    Accept: "application/json",
    "User-Agent": "voilalab-website-paper-checker/1.0 (https://voilalab.github.io)",
    ...(s2ApiKey && { "x-api-key": s2ApiKey }),
  };

  const maxAttempts = 6;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await fetch(url, { headers });
    if (response.ok) return response.json();

    const retryable = response.status === 429 || response.status >= 500;
    const text = await response.text();
    if (!retryable || attempt === maxAttempts) {
      throw new Error(`Semantic Scholar HTTP ${response.status}: ${text}`);
    }

    const retryAfter = Number(response.headers.get("retry-after"));
    const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter * 1000
      : Math.min(32000, 2000 * 2 ** (attempt - 1));
    console.warn(`  Semantic Scholar returned ${response.status} (attempt ${attempt}/${maxAttempts}); retrying in ${delayMs / 1000}s...`);
    await sleep(delayMs);
  }
}

async function fetchAuthorPapers(id) {
  const papers = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const url = `${S2_BASE}/author/${encodeURIComponent(id)}/papers?fields=${S2_FIELDS}&limit=${limit}&offset=${offset}`;
    const page = await fetchS2Json(url);
    const batch = page.data ?? [];
    papers.push(...batch);
    if (typeof page.next !== "number" || batch.length === 0) break;
    offset = page.next;
    await sleep(1100);
  }
  return papers;
}

function normalizeDoi(value) {
  if (!value) return null;
  const cleaned = String(value)
    .trim()
    .replace(/^https?:\/\/(dx\.)?doi\.org\//i, "")
    .toLowerCase();
  return cleaned || null;
}

function extractArxivId(value) {
  if (!value) return null;
  const str = String(value).trim();
  const match = str.match(/(?:arxiv\.org\/(?:abs|pdf)\/|10\.48550\/arxiv\.|arxiv:|^)(\d{4}\.\d{4,5})(?:v\d+)?/i);
  return match ? match[1].toLowerCase() : null;
}

function normalizeTitle(raw) {
  return String(raw ?? "")
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "") // combining diacritics
    .replace(/\\ae\b/gi, "ae")
    .replace(/\\oe\b/gi, "oe")
    .replace(/\\(?:prime|['`^"~.=uvHc])\{?([A-Za-z]?)\}?/g, "$1")
    .replace(/\\[A-Za-z]+\s*/g, " ")
    .replace(/[{}$\\]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function titleTokens(normalized) {
  const rawTokens = normalized.split(" ").filter((t) => t.length > 0);
  // Light singularization so "Representations" matches "Representation"
  return new Set(rawTokens.map((t) => (t.length > 3 && t.endsWith("s") ? t.slice(0, -1) : t)));
}

function titlesMatch(aNorm, bNorm) {
  if (!aNorm || !bNorm) return false;
  if (aNorm === bNorm) return true;

  const shorter = aNorm.length <= bNorm.length ? aNorm : bNorm;
  const longer = aNorm.length <= bNorm.length ? bNorm : aNorm;
  if (shorter.length >= 25 && longer.includes(shorter)) return true;

  const aTokens = titleTokens(aNorm);
  const bTokens = titleTokens(bNorm);
  const minSize = Math.min(aTokens.size, bTokens.size);
  if (minSize < 4) return false;

  let overlap = 0;
  for (const token of aTokens) {
    if (bTokens.has(token)) overlap++;
  }
  const unionSize = aTokens.size + bTokens.size - overlap;
  const jaccard = overlap / unionSize;
  const containment = overlap / minSize;
  return jaccard >= 0.75 || containment >= 0.85;
}

function loadBibIndex() {
  const entries = parseBibtex(fs.readFileSync(BIB_PATH, "utf8"));
  const dois = new Set();
  const arxivIds = new Set();
  const titles = [];

  for (const entry of entries) {
    const doi = normalizeDoi(entry.fields.doi);
    if (doi) dois.add(doi);

    const urlDoi = entry.fields.url?.includes("doi.org/") ? normalizeDoi(entry.fields.url) : null;
    if (urlDoi) dois.add(urlDoi);

    for (const candidate of [entry.fields.eprint, entry.fields.url, entry.fields.doi]) {
      const arxiv = extractArxivId(candidate);
      if (arxiv) arxivIds.add(arxiv);
    }

    const norm = normalizeTitle(entry.fields.title);
    if (norm) titles.push({ key: entry.key, norm });
  }

  return { entries, dois, arxivIds, titles };
}

function loadIgnoreSet() {
  if (!fs.existsSync(IGNORE_PATH)) return new Set();
  const parsed = YAML.parse(fs.readFileSync(IGNORE_PATH, "utf8"));
  if (!Array.isArray(parsed)) return new Set();

  const ids = new Set();
  for (const item of parsed) {
    if (typeof item === "string" && item.trim()) ids.add(item.trim());
    else if (item && typeof item === "object" && item.paperId) ids.add(String(item.paperId).trim());
  }
  return ids;
}

function isInBib(paper, bib) {
  const ext = paper.externalIds ?? {};
  const doi = normalizeDoi(ext.DOI);
  if (doi && bib.dois.has(doi)) return true;

  const arxiv = extractArxivId(ext.ArXiv);
  if (arxiv && bib.arxivIds.has(arxiv)) return true;

  const norm = normalizeTitle(paper.title);
  if (!norm) return false;
  return bib.titles.some((b) => titlesMatch(norm, b.norm));
}

function formatPaperLine(paper) {
  const ext = paper.externalIds ?? {};
  const links = [];
  if (ext.ArXiv) links.push(`[arXiv:${ext.ArXiv}](https://arxiv.org/abs/${ext.ArXiv})`);
  if (ext.DOI && !String(ext.DOI).toLowerCase().startsWith("10.48550/arxiv.")) {
    links.push(`[DOI](https://doi.org/${ext.DOI})`);
  }
  const s2Url = paper.url ?? `https://www.semanticscholar.org/paper/${paper.paperId}`;
  links.push(`[Semantic Scholar](${s2Url})`);

  const metaParts = [];
  if (paper.year) metaParts.push(String(paper.year));
  if (paper.venue) metaParts.push(paper.venue);
  const meta = metaParts.length ? ` (${metaParts.join(" — ")})` : "";

  return `- **${paper.title}**${meta} — ${links.join(" · ")}  \n  \`paperId: ${paper.paperId}\``;
}

function buildIssueBody(missing) {
  const lines = missing.map(formatPaperLine).join("\n");
  return `The following papers appear on [Sara Fridovich-Keil's Semantic Scholar profile](https://www.semanticscholar.org/author/${authorId}) but were not matched in \`assets/ref.bib\`:

${lines}

### How to resolve
- **If it should be on the website:** add its BibTeX entry (with \`abstract\` and \`url\`/\`doi\`) to \`assets/ref.bib\` and its \`code\` URL (or \`code: None\`) to \`_data/papers.yml\`.
- **If it should be skipped** (e.g., thesis, invited talk, duplicate): add its \`paperId\` to \`_data/scholar_ignore.yml\`.

This issue updates automatically and closes once all listed items are either in \`assets/ref.bib\` or ignored.

<sub>Updated daily by \`.github/workflows/semantic-scholar-check.yml\`.</sub>`;
}

async function githubApi(method, route, body) {
  const response = await fetch(`https://api.github.com${route}`, {
    method,
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      ...(githubToken && { Authorization: `Bearer ${githubToken}` }),
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`GitHub ${method} ${route}: HTTP ${response.status} ${await response.text()}`);
  }
  return response.status === 204 ? null : response.json();
}

async function ensureLabel() {
  try {
    await githubApi("GET", `/repos/${site}/labels/${LABEL}`);
  } catch {
    await githubApi("POST", `/repos/${site}/labels`, {
      name: LABEL,
      color: "1d76db",
      description: "Papers found on Semantic Scholar that are missing from assets/ref.bib",
    });
  }
}

async function findOpenIssue() {
  const issues = await githubApi("GET", `/repos/${site}/issues?state=open&labels=${LABEL}&per_page=100`);
  return issues.find((issue) => issue.title === ISSUE_TITLE);
}

const bib = loadBibIndex();
const ignored = loadIgnoreSet();
const s2Papers = await fetchAuthorPapers(authorId);

const missing = s2Papers
  .filter((paper) => !ignored.has(paper.paperId) && !isInBib(paper, bib))
  .sort((a, b) => {
    const dateA = a.publicationDate ?? `${a.year ?? 0}-00-00`;
    const dateB = b.publicationDate ?? `${b.year ?? 0}-00-00`;
    return dateB.localeCompare(dateA) || (a.title ?? "").localeCompare(b.title ?? "");
  });

console.log(
  `Checked ${s2Papers.length} Semantic Scholar papers against ${bib.entries.length} ref.bib entries (${ignored.size} ignored): ${missing.length} unmatched.`
);

if (dryRun) {
  if (missing.length > 0) {
    console.log(`\n[dry run] would open/update "${ISSUE_TITLE}":\n\n${buildIssueBody(missing)}\n`);
  } else {
    console.log("[dry run] all Semantic Scholar papers are present in assets/ref.bib or ignored.");
  }
  process.exit(0);
}

await ensureLabel();
const existing = await findOpenIssue();

if (missing.length > 0) {
  const body = buildIssueBody(missing);
  if (existing) {
    const existingAssignees = new Set((existing.assignees ?? []).map((a) => a.login));
    const needsAssignee = ASSIGNEES.some((login) => !existingAssignees.has(login));
    if (existing.body === body && !needsAssignee) {
      console.log(`Issue #${existing.number} is already up to date.`);
    } else {
      const patch = { body };
      if (needsAssignee) patch.assignees = [...new Set([...existingAssignees, ...ASSIGNEES])];
      await githubApi("PATCH", `/repos/${site}/issues/${existing.number}`, patch);
      console.log(`Updated #${existing.number} (${ISSUE_TITLE})`);
    }
  } else {
    const issue = await githubApi("POST", `/repos/${site}/issues`, {
      title: ISSUE_TITLE,
      body,
      labels: [LABEL],
      assignees: ASSIGNEES,
    });
    console.log(`Created #${issue.number} (${ISSUE_TITLE})`);
  }
} else if (existing) {
  await githubApi("POST", `/repos/${site}/issues/${existing.number}/comments`, {
    body: "All Semantic Scholar papers are now accounted for in `assets/ref.bib` or `_data/scholar_ignore.yml`. Closing.",
  });
  await githubApi("PATCH", `/repos/${site}/issues/${existing.number}`, {
    state: "closed",
    state_reason: "completed",
  });
  console.log(`Closed #${existing.number} (${ISSUE_TITLE})`);
} else {
  console.log("All papers accounted for; no open issue.");
}
