---
layout: default
title: "CV"
permalink: /cv/
description: "Selected curriculum vitae for Houji Du."
redirect_from:
  - /resume
---

<main class="research-page cv-page research-page--decorated" id="main" role="main">
  <div class="research-page__motif" aria-hidden="true"><img src="{{ base_path }}/images/visuals/academic-motif.svg" alt=""></div>
  <header class="research-page__header cv-page__header">
    <p class="section-kicker">Curriculum Vitae</p>
    <h1>Houji Du</h1>
    <p>M.S.E. Scientific Computing student at the University of Pennsylvania working on structured machine learning, representation learning, tensor methods, and scientific ML. My research spans high-order representations, irregular data, temporal learning, and multimodal signals.</p>
    <div class="home-actions">
      <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
      <a class="home-button" href="{{ base_path }}/publications/">Publications</a>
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
    <h2>Research Experience</h2>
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
      <p><em>{{ pub.venue }}</em>, {{ pub.year }} · <a href="{{ pub.url }}" target="_blank" rel="noopener noreferrer">{{ pub.link_label | default: "Paper" }} ↗</a>{% if pub.source_url %} · <a href="{{ pub.source_url }}" target="_blank" rel="noopener noreferrer">{{ pub.source_label }} ↗</a>{% endif %}</p>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Teaching & Mentorship</h2>
    {% for item in site.data.home.teaching %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.period }}</div>
      <div>
        <h3>{{ item.role }}</h3>
        <p>{{ item.organization }}</p>
        <p>{{ item.text }}</p>
      </div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Honors & Programs</h2>
    {% for item in site.data.home.featured_honors %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.year }}</div>
      <div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.detail }}</p>
        <p><a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a>{% if item.secondary_url %} · <a href="{{ item.secondary_url }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label }} ↗</a>{% endif %}</p>
      </div>
    </div>
    {% endfor %}
    {% for item in site.data.home.programs %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.period }}</div>
      <div>
        <h3>{{ item.title }}</h3>
        <p>{{ item.organization }}</p>
        <p>{{ item.description }}</p>
        <p><a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a> · <a href="{{ item.secondary_url }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label }} ↗</a></p>
      </div>
    </div>
    {% endfor %}
    {% for item in site.data.home.honors %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.year }}</div>
      <div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div>
    </div>
    {% endfor %}
    {% for item in site.data.home.additional_recognition %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.year }}</div>
      <div><h3>{{ item.title }}</h3><p>{{ item.detail }} · <a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a></p></div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Selected Academic Foundations</h2>
    {% for item in site.data.home.foundations %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.label }}</div>
      <div><p>{{ item.value }}</p></div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Technical Toolkit</h2>
    {% for item in site.data.home.skills %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.group }}</div>
      <div><p>{{ item.items }}</p></div>
    </div>
    {% endfor %}
  </section>

  <section class="cv-section">
    <h2>Service & Community</h2>
    {% for item in site.data.home.community %}
    <div class="cv-row">
      <div class="cv-row__date">{{ item.year }}</div>
      <div><h3>{{ item.title }}</h3><p>{{ item.detail }} · <a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a></p></div>
    </div>
    {% endfor %}
  </section>
</main>
