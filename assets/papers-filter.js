// /papers/?theme=<slug> (linked from the research page) shows only the papers tagged
// with that theme in _data/papers.yml. Shared by every front end; the page provides:
//   [data-paper-themes]     each paper, with its theme slugs separated by spaces
//   [data-paper-year]       each year's group, hidden when none of its papers match
//   #papers-filter-themes   JSON of theme slugs and titles
//   #papers-filter-note     filled in with "Showing papers on ..."
(function () {
  var themes = JSON.parse(document.getElementById('papers-filter-themes').textContent);
  var slug = new URLSearchParams(window.location.search).get('theme');
  if (!slug || !Object.prototype.hasOwnProperty.call(themes, slug)) return;

  document.querySelectorAll('[data-paper-themes]').forEach(function (paper) {
    paper.hidden = paper.dataset.paperThemes.split(' ').indexOf(slug) === -1;
  });
  document.querySelectorAll('[data-paper-year]').forEach(function (year) {
    year.hidden = !year.querySelector('[data-paper-themes]:not([hidden])');
  });

  var all = document.createElement('a');
  all.href = window.location.pathname;
  all.textContent = 'Show all papers';
  var note = document.getElementById('papers-filter-note');
  note.append('Showing papers on ' + themes[slug] + '. ', all);
  note.hidden = false;
})();
