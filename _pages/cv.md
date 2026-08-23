---
layout: default
title: "CV"
permalink: /cv/
description: "Selected curriculum vitae for Houji Du."
redirect_from:
  - /resume
---

<main class="research-page cv-page" id="main" role="main">
  <header class="research-page__header cv-page__header">
    <p class="section-kicker">Curriculum Vitae</p>
    <h1>Houji Du</h1>
    <p>M.S.E. Scientific Computing student at the University of Pennsylvania working on structured representation learning, healthcare AI, and biomedical data. Previously completed the UESTC–University of Glasgow joint engineering program, earning separate B.Eng. degrees from both institutions.</p>
    <div class="home-actions">
      <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
      <a class="home-button" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">Google Scholar ↗</a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
    </div>
  </header>

  <section class="cv-section">
    <h2>Education</h2>
    {% for item in site.data.home.education %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.period }}</div>
      <div><h3>{{ item.institution }}</h3><p>{{ item.degree }} · {{ item.location }}</p></div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Research & Teaching Experience</h2>
    {% for item in site.data.home.experience %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.period }}</div>
      <div>
        <h3>{{ item.role }} · {{ item.organization }}</h3>
        <p>{{ item.text }}</p>
      </div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Publications</h2>
    {% for pub in site.data.home.selected_publications %}
    <div class="cv-publication">
      <p><strong>{{ pub.title }}</strong></p>
      <p>{{ pub.authors_html }}</p>
      {% if pub.author_note %}<p>{{ pub.author_note }}</p>{% endif %}
      <p><em>{{ pub.venue }}</em>, {{ pub.year }} · <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.link_label | default: "Paper" }} ↗</a></p>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Selected Honors</h2>
    {% for item in site.data.home.honors_all %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.year }}</div>
      <div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Research Focus</h2>
    <p>Structured representation learning; longitudinal and healthcare AI; tensor methods; biomedical imaging and signals; multimodal machine learning.</p>
  </section>
</main>
