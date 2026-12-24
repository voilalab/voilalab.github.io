#!/usr/bin/env node
// Checks Sara Fridovich-Keil's Semantic Scholar and OpenAlex profiles for
// papers missing from assets/ref.bib, and maintains a single GitHub issue
// listing them.
//
// If a source fails, the other is still reported, papers already listed from the
// failed source stay listed, the issue is left open, and the run exits non-zero.
//
// Run daily by .github/workflows/semantic-scholar-check.yml.
//
// Usage:
//   GITHUB_TOKEN=... GITHUB_REPOSITORY=voilalab/voilalab.github.io node scripts/check-semantic-scholar.mjs
//   node scripts/check-semantic-scholar.mjs --dry-run [--author <id>]
//
// Optional environment variables:
//   SEMANTIC_SCHOLAR_AUTHOR_ID  Semantic Scholar author ID (default: 1405260934)
//   SEMANTIC_SCHOLAR_API_KEY    S2 API key for dedicated rate limits
//   OPENALEX_AUTHOR_ID          OpenAlex author ID (default: A5049727497)
//   OPENALEX_API_KEY            Free OpenAlex key for a dedicated daily allowance

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import YAML from "yaml";
import { parseBibtex } from "./lib/bibtex.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const BIB_PATH = path.join(ROOT, "assets", "ref.bib");
const IGNORE_PATH = path.join(ROOT, "_data", "scholar_ignore.yml");

const DEFAULT_AUTHOR_ID = "1405260934";
const DEFAULT_OPENALEX_AUTHOR_ID = "A5049727497";
const LABEL = "missing-papers";
const ISSUE_TITLE = "Papers on Semantic Scholar or OpenAlex missing from ref.bib";
const ASSIGNEES = ["bburns-ds"];
const S2_BASE = "https://api.semanticscholar.org/graph/v1";
const OPENALEX_BASE = "https://api.openalex.org";
const S2 = "Semantic Scholar";
const OPENALEX = "OpenAlex";
const S2_FIELDS = "title,year,publicationDate,venue,url,externalIds,authors";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const authorIdx = args.indexOf("--author");
const authorId =
  (authorIdx >= 0 ? args[authorIdx + 1] : null) ??
  process.env.SEMANTIC_SCHOLAR_AUTHOR_ID ??
  DEFAULT_AUTHOR_ID;
// `||` because GitHub Actions passes unset secrets as empty strings.
const openAlexAuthorId = process.env.OPENALEX_AUTHOR_ID || DEFAULT_OPENALEX_AUTHOR_ID;

const site = process.env.GITHUB_REPOSITORY ?? "voilalab/voilalab.github.io";
const githubToken = process.env.GITHUB_TOKEN;
const s2ApiKey = process.env.SEMANTIC_SCHOLAR_API_KEY;
const openAlexApiKey = process.env.OPENALEX_API_KEY;

if (!dryRun && !githubToken) {
  console.error("GITHUB_TOKEN is required unless --dry-run is passed");
  process.exit(1);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Never log `url`: OpenAlex takes its key as a query parameter.
async function fetchJson(source, url, extraHeaders = {}) {
  const headers = {
    Accept: "application/json",
    "User-Agent": "voilalab-website-paper-checker/1.0 (https://voilalab.github.io)",
    ...extraHeaders,
  };

  const maxAttempts = 6;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(60000) });
    if (response.ok) return response.json();

    const retryable = response.status === 429 || response.status >= 500;
    const text = await response.text();
    if (!retryable || attempt === maxAttempts) {
      throw new Error(`${source} HTTP ${response.status}: ${text}`);
    }

    const retryAfter = Number(response.headers.get("retry-after"));
    const delayMs = Number.isFinite(retryAfter) && retryAfter > 0
      ? retryAfter * 1000
      : Math.min(32000, 2000 * 2 ** (attempt - 1));
    console.warn(`  ${source} returned ${response.status} (attempt ${attempt}/${maxAttempts}); retrying in ${delayMs / 1000}s...`);
    await sleep(delayMs);
  }
}

async function fetchSemanticScholarPapers() {
  const papers = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const url = `${S2_BASE}/author/${encodeURIComponent(authorId)}/papers?fields=${S2_FIELDS}&limit=${limit}&offset=${offset}`;
    const page = await fetchJson(S2, url, s2ApiKey ? { "x-api-key": s2ApiKey } : {});
    const batch = page.data ?? [];
    papers.push(...batch);
    if (typeof page.next !== "number" || batch.length === 0) break;
    offset = page.next;
    await sleep(1100);
  }

  return papers.map((paper) => ({
    title: paper.title,
    year: paper.year,
    date: paper.publicationDate,
    venue: paper.venue,
    doi: normalizeDoi(paper.externalIds?.DOI),
    arxiv: extractArxivId(paper.externalIds?.ArXiv),
    ids: { [S2]: paper.paperId },
    links: { [S2]: paper.url ?? `https://www.semanticscholar.org/paper/${paper.paperId}` },
  }));
}

async function fetchOpenAlexPapers() {
  const works = [];
  const perPage = 100;

  for (let page = 1; ; page++) {
    const params = new URLSearchParams({
      filter: `author.id:${openAlexAuthorId}`,
      select: "id,doi,title,publication_year,publication_date,primary_location,locations",
      "per-page": String(perPage),
      page: String(page),
      ...(openAlexApiKey && { api_key: openAlexApiKey }),
    });
    const batch = (await fetchJson(OPENALEX, `${OPENALEX_BASE}/works?${params}`)).results ?? [];
    works.push(...batch);
    if (batch.length < perPage) break;
  }

  return works.map((work) => {
    const urls = [work.doi, ...(work.locations ?? []).map((location) => location.landing_page_url)];
    return {
      title: work.title,
      year: work.publication_year,
      date: work.publication_date,
      venue: work.primary_location?.source?.display_name,
      doi: normalizeDoi(work.doi),
      arxiv: urls.map(extractArxivId).find(Boolean),
      ids: { [OPENALEX]: work.id.split("/").pop() },
      links: { [OPENALEX]: work.id },
    };
  });
}

// Neither profile is empty, so zero papers means
// the source is broken, not that everything is accounted for.
async function fetchAllSources() {
  const sources = [
    [S2, fetchSemanticScholarPapers],
    [OPENALEX, fetchOpenAlexPapers],
  ];
  const results = await Promise.allSettled(sources.map(([, fetchPapers]) => fetchPapers()));
  const papers = [];
  const failed = [];
  results.forEach((result, i) => {
    const name = sources[i][0];
    if (result.status === "fulfilled" && result.value.length > 0) {
      console.log(`${name}: ${result.value.length} papers.`);
      papers.push(...result.value);
    } else {
      failed.push(name);
      console.error(`::error::${name} check failed: ${result.reason?.message ?? "no papers returned"}`);
    }
  });
  return { papers, failed, allFailed: failed.length === sources.length };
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

function loadIgnoreList() {
  const ignore = { ids: new Set(), dois: new Set(), titles: new Set(), size: 0 };
  if (!fs.existsSync(IGNORE_PATH)) return ignore;
  const parsed = YAML.parse(fs.readFileSync(IGNORE_PATH, "utf8"));
  if (!Array.isArray(parsed)) return ignore;

  for (const raw of parsed) {
    const item = typeof raw === "string" ? { paperId: raw } : raw;
    if (!item || typeof item !== "object") continue;
    for (const id of [item.paperId, item.openAlexId]) if (id) ignore.ids.add(String(id).trim());
    if (item.doi) ignore.dois.add(normalizeDoi(item.doi));
    if (item.title) ignore.titles.add(normalizeTitle(item.title));
    ignore.size++;
  }
  return ignore;
}

function isIgnored(paper, ignore) {
  return (
    Object.values(paper.ids).some((id) => ignore.ids.has(id)) ||
    ignore.dois.has(paper.doi) ||
    ignore.titles.has(normalizeTitle(paper.title))
  );
}

function isInBib(paper, bib) {
  if (paper.doi && bib.dois.has(paper.doi)) return true;
  if (paper.arxiv && bib.arxivIds.has(paper.arxiv)) return true;

  const norm = normalizeTitle(paper.title);
  if (!norm) return false;
  return bib.titles.some((b) => titlesMatch(norm, b.norm));
}

// Combines the same paper across sources. Titles must match exactly here: a
// fuzzy match could hide a new paper behind a similarly named one.
function mergePapers(papers) {
  const merged = [];
  for (const paper of papers) {
    const norm = normalizeTitle(paper.title);
    const same = merged.find(
      (m) =>
        (paper.doi && m.doi === paper.doi) ||
        (paper.arxiv && m.arxiv === paper.arxiv) ||
        (norm && normalizeTitle(m.title) === norm)
    );
    if (!same) {
      merged.push({ ...paper, ids: { ...paper.ids }, links: { ...paper.links } });
      continue;
    }
    for (const key of ["year", "date", "venue", "doi", "arxiv"]) same[key] ||= paper[key];
    same.ids = { ...paper.ids, ...same.ids };
    same.links = { ...paper.links, ...same.links };
  }
  return merged;
}

function formatPaperLine(paper) {
  const links = [];
  if (paper.arxiv) links.push(`[arXiv:${paper.arxiv}](https://arxiv.org/abs/${paper.arxiv})`);
  if (paper.doi && !paper.doi.startsWith("10.48550/arxiv.")) links.push(`[DOI](https://doi.org/${paper.doi})`);
  for (const [source, url] of Object.entries(paper.links)) links.push(url ? `[${source}](${url})` : source);

  const metaParts = [paper.year, paper.venue].filter(Boolean);
  const meta = metaParts.length ? ` (${metaParts.join(" — ")})` : "";

  const ids = [];
  if (paper.ids[S2]) ids.push(`\`paperId: ${paper.ids[S2]}\``);
  if (paper.ids[OPENALEX]) ids.push(`\`openAlexId: ${paper.ids[OPENALEX]}\``);

  return `- **${paper.title}**${meta} — ${links.join(" · ")}  \n  ${ids.join(" · ")}`;
}

// The listed papers are stored in a hidden comment so that a later run can keep
// the ones from a source that is down.
const STATE_PATTERN = /<!-- papers: (.*) -->/;

function readListedPapers(issue) {
  const match = issue?.body?.match(STATE_PATTERN);
  if (!match) return null;
  try {
    return JSON.parse(match[1]);
  } catch {
    return null;
  }
}

function buildIssueBody(missing) {
  const lines = missing.map(formatPaperLine).join("\n");
  // Escaped so that a title cannot end the HTML comment.
  const state = JSON.stringify(missing).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
  return `The following papers appear on Sara Fridovich-Keil's [Semantic Scholar](https://www.semanticscholar.org/author/${authorId}) or [OpenAlex](https://openalex.org/${openAlexAuthorId}) profile but were not matched in \`assets/ref.bib\`:

${lines}

### How to resolve
- **If it should be on the website:** add its BibTeX entry (with \`abstract\` and \`url\`/\`doi\`) to \`assets/ref.bib\` and its \`code\` URL (or \`code: None\`) to \`_data/papers.yml\`.
- **If it should be skipped** (e.g., thesis, invited talk, duplicate): add its \`title\`, \`doi\`, \`paperId\` or \`openAlexId\` to \`_data/scholar_ignore.yml\`.

This issue updates automatically and closes once all listed items are either in \`assets/ref.bib\` or ignored.

<sub>Updated daily by \`.github/workflows/semantic-scholar-check.yml\`.</sub>
<!-- papers: ${state} -->`;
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
      description: "Papers found on Semantic Scholar or OpenAlex that are missing from assets/ref.bib",
    });
  }
}

async function findOpenIssue() {
  const issues = await githubApi("GET", `/repos/${site}/issues?state=open&labels=${LABEL}&per_page=100`);
  return issues.find((issue) => !issue.pull_request);
}

const bib = loadBibIndex();
const ignore = loadIgnoreList();
const { papers, failed, allFailed } = await fetchAllSources();
if (allFailed) {
  console.error("Every source failed; leaving the issue unchanged.");
  process.exit(1);
}
// Still update the issue from the sources that worked, but show the run as failed.
if (failed.length > 0) process.exitCode = 1;

const existing = dryRun ? null : await findOpenIssue();
const previous = readListedPapers(existing);
if (failed.length > 0 && existing && !previous) {
  console.error(`Cannot tell which papers in #${existing.number} came from ${failed.join(", ")}; leaving it unchanged.`);
  process.exit(1);
}
const carried = (previous ?? []).filter((paper) => failed.some((source) => paper.ids[source]));

const missing = mergePapers([...papers, ...carried])
  .filter((paper) => !isIgnored(paper, ignore) && !isInBib(paper, bib))
  .sort((a, b) => {
    const dateA = a.date ?? `${a.year ?? 0}-00-00`;
    const dateB = b.date ?? `${b.year ?? 0}-00-00`;
    return dateB.localeCompare(dateA) || (a.title ?? "").localeCompare(b.title ?? "");
  });

console.log(
  `Checked ${papers.length} profile entries against ${bib.entries.length} ref.bib entries (${ignore.size} ignored): ${missing.length} unmatched.`
);

if (dryRun) {
  if (missing.length > 0) {
    console.log(`\n[dry run] would open/update "${ISSUE_TITLE}":\n\n${buildIssueBody(missing)}\n`);
  } else {
    console.log("[dry run] all papers are present in assets/ref.bib or ignored.");
  }
  process.exit();
}

await ensureLabel();

if (missing.length > 0) {
  const body = buildIssueBody(missing);
  if (existing) {
    const existingAssignees = new Set((existing.assignees ?? []).map((a) => a.login));
    const needsAssignee = ASSIGNEES.some((login) => !existingAssignees.has(login));
    if (existing.body === body && existing.title === ISSUE_TITLE && !needsAssignee) {
      console.log(`Issue #${existing.number} is already up to date.`);
    } else {
      const patch = { title: ISSUE_TITLE, body };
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
} else if (existing && failed.length > 0) {
  console.log(`Nothing unmatched, but ${failed.join(", ")} failed; leaving #${existing.number} open.`);
} else if (existing) {
  await githubApi("POST", `/repos/${site}/issues/${existing.number}/comments`, {
    body: "All papers are now accounted for in `assets/ref.bib` or `_data/scholar_ignore.yml`. Closing.",
  });
  await githubApi("PATCH", `/repos/${site}/issues/${existing.number}`, {
    state: "closed",
    state_reason: "completed",
  });
  console.log(`Closed #${existing.number} (${ISSUE_TITLE})`);
} else {
  console.log("No unmatched papers and no open issue.");
}
