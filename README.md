# VOILA Lab Website

Source for the VOILA research group website at Georgia Tech, served at <https://voilalab.github.io>.

Jekyll site, forked from [`sbryngelson/academic-website-template`](https://github.com/sbryngelson/academic-website-template). See upstream for design details and the original quick-start guide.

## Updating information

Pick the issue template that matches what you want to change — each opens a pre-filled issue:

1. [My team page info needs updating](https://github.com/voilalab/voilalab.github.io/issues/new?template=1_member-update.yml)
2. [I'm a new lab member and not yet on the team page](https://github.com/voilalab/voilalab.github.io/issues/new?template=2_member-addition.yml)
3. [A paper of ours was accepted to a venue](https://github.com/voilalab/voilalab.github.io/issues/new?template=3_paper-acceptance.yml)
4. [A paper of ours was posted on arXiv](https://github.com/voilalab/voilalab.github.io/issues/new?template=4_paper-arxiv.yml)
5. [Other news - a talk, award, fellowship, etc.](https://github.com/voilalab/voilalab.github.io/issues/new?template=5_news.yml)

## Lab information

- For editing opening-related information (hiring plans, funded positions, and what strong applicants usually have), edit: [`_data/openings.yml`](_data/openings.yml). This appears on the Home page, and the hiring and funding text also appears on the Prospective page.
- For editing prospective student advice (how to apply, qualifications, advising, and advice for PhD students), edit: [`_pages/prospective.md`](_pages/prospective.md). This appears only on the Prospective page.

## Quick start

Prerequisites:
- **Ruby 3.2.4** (pinned in `.ruby-version`; install via `rbenv`, `asdf`, or `chruby`)
- **Bundler** (`gem install bundler`)
- **Node 20+** — only needed to preview project pages or run the paper checks; not required for content edits

```bash
git clone git@github.com:voilalab/voilalab.github.io.git
cd voilalab.github.io
bundle install
bundle exec jekyll serve
# open http://localhost:4000
```

Live-reload works on most files; **`_config.yml` changes require restarting the server**.

## Deploying

Push to `main`. GitHub Actions (`.github/workflows/deploy.yml`) builds Jekyll and publishes to GitHub Pages. Watch the **Actions** tab for green; live in roughly two minutes.

There is no manual deploy step and no staging environment.

### Lab docs

`/docs/` (`_pages/docs.md`) is a reformatted copy of the lab's Google Doc, edited by
hand. `scripts/lab-docs-source.md` is the doc as it was when the page was last updated.

- A daily workflow (`.github/workflows/lab-docs-check.yml`) opens a `lab-docs` issue
  showing what changed in the doc. `npm run docs:check -- --dry-run` prints it locally.
- To update the page, make the same changes in `_pages/docs.md`, run
  `npm run docs:pull` to save the doc's new text, and open a PR with both. The issue
  then closes itself.
- The doc has to stay viewable by anyone with the link.

### Project pages

Some papers have a project page whose content lives in the paper's own
repository (`docs/`). This site pulls each page's body in at a pinned commit
and wraps it in the site's header, footer and styling. The page keeps its old
URL, `/<repository name>/`. Authors: see [PROJECT_PAGES.md](PROJECT_PAGES.md).

- `_data/projects.yml` lists each project repository and the commit to build.
- The deploy workflow runs `npm run projects:import`
  (`scripts/import-projects.mjs`) before Jekyll. It generates
  `_projects/<name>/` (gitignored), which the `projects` collection in
  `_config.yml` serves at `/<name>/`.
- A daily workflow (`.github/workflows/project-page-updates.yml`) opens or
  updates one `project-page-update` issue per project when its `docs/` has
  commits past the pin, and closes it once the pin catches up.
- To deploy a project page update: preview it (below), change its `ref` in
  `_data/projects.yml`, and merge a PR that says "Closes #<issue>".

Preview a project page from a local checkout (the project does not need to be in
the manifest):

```bash
npm install
npm run projects:import -- --local INR-benchmark=/path/to/INR-benchmark
bundle exec jekyll serve
```

`npm run projects:import` with no `--local` goes back to the pinned versions.

## Front-end options

Several front ends can be tried side by side. They share all data and page text;
each has its own copy of the layouts, includes and styles.

```bash
scripts/new-option.sh b    # copies the current front end to _variants/b/
bundle exec jekyll serve --config _config.yml,_config.b.yml --port 4001
```

Use a different port for each one to compare them. Without `--config`, Jekyll builds
the default front end, which is the one that gets deployed. Keep text, links and
people in `_data/` and `_pages/`, never in a layout.

To adopt an option, replace `_layouts/`, `_includes/` and `_sass/` with its folders, then
delete `_variants/` and the option configs.

## Where things live

| Want to change... | Edit |
|---|---|
| A paper | `assets/ref.bib` (BibTeX) |
| People (PI, members, alumni) or the group photo | `_data/team.yml`; photos in `images/teampic/` |
| News blurb | `_data/news.yml` |
| Lab docs page | `_pages/docs.md`; see [Lab docs](#lab-docs) |
| Openings text (Home and Prospective) | `_data/openings.yml` |
| Course list | `_data/teaching.yml` |
| Research area card | `_data/research.yml`; thumbnail SVG in `images/research/` |
| Home page copy | `_pages/home.md` |
| Text of another page | `_pages/{team,research,papers,teaching,prospective}.md` |
| How a page is arranged | `_layouts/` (one per page) and `_includes/` |
| Navbar and footer links | `_data/navigation.yml` |
| Site styling | `_sass/site.scss` |
| A project page | The paper's repository, `docs/`; pinned commit in `_data/projects.yml` |
| How a paper is displayed | `_includes/paper-entry.html`, `_includes/paper-authors.html` |
| Paper fields and order | `_plugins/papers.rb` |

## Common gotchas

- **`bundle install` failing on native gems** (typically `nokogiri` or `sass-embedded`): run `bundle pristine` to rebuild compiled extensions.
- **Duplicate papers or wrong links**: every entry in `ref.bib` needs a unique key. `npm run papers:check` reports duplicates.
- **Images not appearing on Pages but fine locally**: Jekyll on GitHub is case-sensitive; double-check filenames.

## Repository layout

```
_config.yml          site-wide config
_data/               structured content (people, news, openings, navigation, ...)
_includes/           partials used by layouts
_layouts/            page templates, one per page (home, team, papers, ...)
_pages/              the text of each top-level page
_plugins/            papers.rb builds the paper list, text.rb renders Markdown from _data/
_projects/           generated project pages (gitignored; see PROJECT_PAGES.md)
scripts/             project page importer, update checker, and paper checks
_sass/site.scss      stylesheet
assets/              ref.bib, main.scss, downloadable PDFs
images/              teampic/, research/, logopic/
.github/workflows/   GitHub Actions (deploy, paper checks, update checks)
```

## Template 

Officially forked from [`sbryngelson/academic-website-template`](https://github.com/sbryngelson/academic-website-template) (MIT), but in reality was forked from the [comp-physics website](https://github.com/comp-physics/comp-physics.github.io) which uses the template.
