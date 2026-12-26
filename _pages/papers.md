---
title: "Papers"
layout: page
sitemap: true
permalink: /papers/
---

## Publications

<p class="text-muted" style="font-size:0.9em;">* denotes equal contribution</p>

<p class="papers-filter-note" id="papers-filter-note" hidden></p>


<div class="jumbotron papers-card" markdown="0">
{% assign years = site.data.publications | group_by: "year" %}
{% for year in years %}
<h2 class="bibliography">{{ year.name }}</h2>
<ol class="bibliography">
{% for paper in year.items %}
<li>{% include paper-entry.html paper=paper %}</li>
{% endfor %}
</ol>
{% endfor %}
</div>

<script>
// /papers/?theme=<slug> (linked from the research page) shows only papers tagged
// with that theme in _data/papers.yml.
(function () {
    var themes = {
{%- for theme in site.data.research.themes %}
        {{ theme.slug | jsonify }}: {{ theme.title | jsonify }}{% unless forloop.last %},{% endunless %}
{%- endfor %}
    };
    var slug = new URLSearchParams(window.location.search).get('theme');
    if (!slug || !themes.hasOwnProperty(slug)) return;
    document.querySelectorAll('.pub-entry').forEach(function (entry) {
        var tags = (entry.dataset.themes || '').split(' ');
        if (tags.indexOf(slug) === -1) entry.closest('li').hidden = true;
    });
    document.querySelectorAll('ol.bibliography').forEach(function (list) {
        if (list.querySelector('li:not([hidden]) .pub-entry')) return;
        list.hidden = true;
        var heading = list.previousElementSibling;
        if (heading && heading.matches('h2.bibliography')) heading.hidden = true;
    });
    var note = document.getElementById('papers-filter-note');
    note.textContent = 'Showing papers on ' + themes[slug] + '.';
    var all = document.createElement('a');
    all.href = window.location.pathname;
    all.textContent = 'Show all papers';
    note.appendChild(all);
    note.hidden = false;
})();

document.addEventListener('click', function (event) {
    var btn = event.target.closest('.bib-toggle');
    if (!btn) return;
    var panel = document.getElementById(btn.dataset.bibTarget);
    if (!panel) return;
    panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
});
</script>
