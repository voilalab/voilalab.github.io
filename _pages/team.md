---
title: "Team"
layout: page
sitemap: true
permalink: /team/
---

## Team

<center>	
{% assign group = site.data.team.group_photo %}
<img src="{{ '/images/teampic/' | append: group.image | relative_url }}" width="{{ group.width }}" height="{{ group.height }}" style="width: 100%; height: auto; border-radius: 8px;" alt="{{ group.alt }}"/>
{{ group.caption | markdownify | remove: '<p>' | remove: '</p>' | strip }}
</center>

{% assign member = site.data.team.pi %}
<div class="jumbotron">
<div class="row">
<h3>{{ member.name }}</h3>
<div class="col-sm-3">
<center>
  <img src="{{ '/images/teampic/' | append: member.photo | relative_url }}" width="90%" style="max-width:250px" alt="Photo of {{ member.name }}"/>
</center>
</div>
<div class="col-sm-9 col-12">
  <p class="pi-info"><i>{{ member.title }}</i><br/>{{ member.affiliations | join: "<br/>" }}</p>
   {% if member.website %}<a href="{{ member.website }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s Georgia Tech profile"><i class="ai ai-archive-square ai-2x"></i></a> {% endif %}
  {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" rel="noopener noreferrer" aria-label="Email {{ member.name }}"><i class="fa fa-envelope-square fa-2x"></i></a> {% endif %}
  {% if member.cv %} <a href="{{ member.cv | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s CV"><i class="ai ai-cv-square ai-2x"></i></a> {% endif %}
  {% if member.scholar %} <a href="{{ member.scholar }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s Google Scholar profile"><i class="ai ai-google-scholar-square ai-2x"></i></a> {% endif %}
  {% if member.github %} <a href="{{ member.github }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s GitHub profile"><i class="fab fa-github-square fa-2x"></i></a> {% endif %}
</div>
</div>
</div>

### Members

<div class="jumbotron">

{% assign number_printed = 0 %}
{% for member in site.data.team.members %}

{% assign even_odd = number_printed | modulo: 2 %}

{% if even_odd == 0 %}
<div class="row">
{% endif %}

<div class="col-sm-2 col-12">
  <img src="{{ '/images/teampic/' | append: member.photo | relative_url }}" width="100%" style="max-width:250px" alt="Photo of {{ member.name }}"/>
</div>
<div class="col-sm-4 col-12">
  <h5>{{ member.name }}</h5>
  <p class="member-role">{{ member.role }}</p>
  <p class="member-notes">{% if member.notes %}{{ member.notes }}{% else %}&nbsp;{% endif %}</p>
  {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" rel="noopener noreferrer" aria-label="Email {{ member.name }}"><i class="fa fa-envelope-square fa-2x"></i></a> {% endif %} {% if member.website %} <a href="{{ member.website }}" target="_blank" rel="noopener noreferrer" aria-label="Visit {{ member.name }}'s website"><i class="fas fa-square-up-right fa-2x"></i></a> {% endif %} {% if member.scholar %} <a href="{{ member.scholar }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s Google Scholar profile"><i class="ai ai-google-scholar-square ai-2x"></i></a> {% endif %} {% if member.github %} <a href="{{ member.github }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s GitHub profile"><i class="fab fa-github-square fa-2x"></i></a> {% endif %} {% if member.linkedin %} <a href="{{ member.linkedin }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s LinkedIn profile"><i class="fab fa-linkedin fa-2x"></i></a> {% endif %}
</div>

{% assign number_printed = number_printed | plus: 1 %}

{% if even_odd == 1 %}
</div>
{% endif %}

{% endfor %}

{% assign even_odd = number_printed | modulo: 2 %}
{% if even_odd == 1 %}
</div>
{% endif %}

</div>

{% assign alumni = site.data.team.alumni %}
{% if alumni.phd.size > 0 %}
### PhD alumni
<div class="jumbotron">
{% for member in alumni.phd %}
* {% include alumni-entry.html member=member %}
{% endfor %}
</div>
{% endif %}

{% if alumni.ms.size > 0 %}
### MS alumni
<div class="jumbotron">
{% for member in alumni.ms %}
* {% include alumni-entry.html member=member %}
{% endfor %}
</div>
{% endif %}

{% if alumni.undergrad.size > 0 %}
### Undergraduate alumni
<div class="jumbotron">
{% for member in alumni.undergrad %}
* {% include alumni-entry.html member=member %}
{% endfor %}
</div>
{% endif %}
