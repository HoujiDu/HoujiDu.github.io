---
layout: default
title: "Honors & Programs"
permalink: /honors/
description: "Selected competition awards, technical programs, and academic distinctions of Houji Du."
---

<main class="research-page research-page--wide research-page--decorated" id="main" role="main">
  <div class="research-page__motif" aria-hidden="true"><img src="{{ base_path }}/images/visuals/academic-motif.svg" alt=""></div>
  <header class="academic-page-hero">
    <p class="section-kicker">Honors & programs</p>
    <h1>Technical work under real constraints.</h1>
    <div class="academic-page-hero__grid">
      <p class="academic-page-hero__lead">The competition results I value most are not isolated medals. They are evidence that I can carry a technical idea through sensing, modeling, implementation, debugging, and system-level evaluation.</p>
      <p>The two projects below test very different capabilities—multimodal AI and autonomous robotics—but both required the model to survive outside a clean offline experiment.</p>
    </div>
  </header>

  <section class="story-list" aria-label="Competition stories">
    {% for item in site.data.home.featured_honors %}
    <article class="award-story">
      <div class="award-story__index"><span>{{ item.year }}</span><img src="{{ base_path }}{{ item.image }}" alt="" aria-hidden="true"></div>
      <div class="award-story__body">
        <p class="section-kicker">{{ item.detail }}</p>
        <h2>{{ item.title }}</h2>
        <div class="award-story__grid">
          <div><h3>Challenge</h3><p>{{ item.challenge }}</p></div>
          <div><h3>My role</h3><p>{{ item.my_role }}</p></div>
          <div><h3>Technical contribution</h3><p>{{ item.technical_contribution }}</p></div>
          <div><h3>Why it matters</h3><p>{{ item.why_it_matters }}</p></div>
        </div>
        <div class="source-links source-links--prominent">
          <a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} <span aria-hidden="true">↗</span></a>
          {% if item.secondary_url %}<a href="{{ item.secondary_url }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label }} <span aria-hidden="true">↗</span></a>{% endif %}
        </div>
      </div>
    </article>
    {% endfor %}
  </section>

  <section class="research-page__section">
    <div class="section-heading"><p class="section-kicker">Selective technical formation</p><h2>Programs that shaped how I build.</h2></div>
    <div class="credential-grid">
      {% for item in site.data.home.programs %}
      <article class="credential-card">
        <div class="credential-card__art"><img src="{{ base_path }}{{ item.image }}" alt="" aria-hidden="true"></div>
        <p class="credential-card__period">{{ item.period }}</p>
        <h3>{{ item.title }}</h3>
        <p class="credential-card__org">{{ item.organization }}</p>
        <p>{{ item.description }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="research-page__section">
    <div class="section-heading"><p class="section-kicker">Academic distinctions</p><h2>Repeated academic recognition.</h2></div>
    <div class="compact-list compact-list--wide">
      {% for item in site.data.home.honors %}
      <article class="compact-item"><span>{{ item.year }}</span><div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div></article>
      {% endfor %}
    </div>
  </section>

  <nav class="page-link-grid" aria-label="Related pages">
    <a class="page-link-card" href="{{ base_path }}/research/"><span>Research</span><strong>Research agenda</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/experience/"><span>Experience</span><strong>Research trajectory</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/cv/"><span>CV</span><strong>Full compact record</strong><i>→</i></a>
  </nav>
</main>
