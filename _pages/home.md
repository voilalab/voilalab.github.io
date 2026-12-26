---
title: "Home"
layout: default
sitemap: true
permalink: /
---

<div class="col-12 col-sm-8">
## Welcome!

We're the **VOILA Lab at Georgia Tech**.
Our lab's research applies techniques from machine learning, signal processing, and optimization to solve inverse problems in computational imaging, including tasks in computer vision, medical imaging, and scientific imaging.

Please see our <a href="{{ site.url }}{{ site.baseurl }}/research">research areas page</a> for our lab's recent research, and our <a href="{{ site.url }}{{ site.baseurl }}/papers">papers page</a> for an exhaustive listing of our lab's work.

**Research areas:**
<div class="research-chips" markdown="0">
  <span class="chip">Computational imaging</span>
  <span class="chip">Machine learning</span>
  <span class="chip">Signal processing</span>
  <span class="chip">Inverse problems</span>
</div>

</div>
<div class="col-sm-4 col-12">
<div>
{% assign member = site.data.team.pi %}
<div class="jumbotron">
   <center>
	 <a href="{{ '/team/' | relative_url }}"><img src="{{ '/images/teampic/' | append: member.photo | relative_url }}" width="75%" style="display:inline-block; margin-left:auto; margin-right:auto; margin-bottom:5px;" alt="Photo of {{ member.name }}"/></a>
   <h5>{{ member.name }}</h5>
   <h6>{{ member.role }}<br/>{{ member.affiliations_short | join: "<br/>" }}</h6>
   <div style="margin-bottom:5px">
   {% if member.website %}<a href="{{ member.website }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s Georgia Tech profile"><i class="ai ai-archive-square ai-2x"></i></a> {% endif %}
   {% if member.email %}<a href="mailto:{{ member.email }}" target="_blank" rel="noopener noreferrer" aria-label="Email {{ member.name }}"><i class="fa fa-envelope-square fa-2x"></i></a> {% endif %}
   {% if member.cv %} <a href="{{ member.cv | relative_url }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s CV"><i class="ai ai-cv-square ai-2x"></i></a> {% endif %}
   {% if member.scholar %} <a href="{{ member.scholar }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s Google Scholar profile"><i class="ai ai-google-scholar-square ai-2x"></i></a> {% endif %}
   {% if member.github %} <a href="{{ member.github }}" target="_blank" rel="noopener noreferrer" aria-label="View {{ member.name }}'s GitHub profile"><i class="fab fa-github-square fa-2x"></i></a> {% endif %}
  </div>
  </center>
</div>
</div>
</div>
<div class="col-sm-12">

<div class="jumbotron">
<h2>Thinking about joining the group?</h2>

In general, I plan to hire 1-2 PhD students per year, but that may fluctuate year to year.

Please read the <a href="{{ site.url }}{{ site.baseurl }}/prospective.html">Prospective</a> page for detailed instructions before contacting me. If you are a prospective student planning to apply to Georgia Tech, <strong>there is no need to email me</strong>.

Our lab has a funded PhD fellowship opening (starting Fall 2027) for research in diffusion models for computational imaging, with application to event-based cameras. Due to funder requirements, this fellowship is restricted to US citizens. If interested, please apply to the digital signal processing (DSP) research area in the ECE PhD program and list me as a potential advisor.

<strong>What strong applicants usually have:</strong> a solid foundation in linear algebra, optimization, signal processing, probability & statistics, and algorithms & data structures. Most projects use Python (including GPU and autodiff libraries like PyTorch, JAX, and CuPy), but familiarity with lower-level languages like CUDA or C++ is a bonus
</div>

<div class="jumbotron">
<h2>News</h2>
  {% for article in site.data.news limit:10%}
  <p>
    <span class="news-date">{{ article.date | date_to_long_string: "ordinal", "US" }}</span>
    <br/>
    {% include news-headline.html article=article %}
  </p>
  {% endfor %}
  
  <h5><a href="{{ site.url }}{{ site.baseurl }}/allnews.html">... see all News</a></h5>
</div>
</div>
