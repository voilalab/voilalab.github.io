---
title: "Teaching"
layout: page
sitemap: true
permalink: /teaching/
---

## Teaching

<div class="jumbotron">

| Course | Terms |
| ------ | ----- |
{% for course in site.data.teaching -%}
| {{ course.code }} {{ course.name }} | {{ course.semesters | join: ", " }} |
{% endfor %}
</div>
