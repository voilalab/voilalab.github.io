---
title: "News"
layout: page
sitemap: true
permalink: /allnews.html
---

## News

<div class="jumbotron">
{% assign current_year = "" %}
{% for article in site.data.news %}
{% assign article_year = article.date | date: "%Y" %}
{% assign article_id = article.date | date: "%Y-%m-%d" | append: "-" | append: article.headline | strip_html | truncatewords: 6, "" | slugify %}
{% if article_year != current_year %}
{% if current_year != "" %}
</div>
{% endif %}
<h3 class="news-year">{{ article_year }}</h3>
<div>
{% assign current_year = article_year %}
{% endif %}
<div id="news-{{ article_id }}" class="news-item">
<h3 class="visually-hidden" id="news-item-{{ article_id }}">{{ article.headline | strip_html | truncate: 120 }}</h3>
<p class="news-item-date">{{ article.date }}</p>
<p>{{ article.headline }}</p>
</div>
{% endfor %}
</div>
</div>
