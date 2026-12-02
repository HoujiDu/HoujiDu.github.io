---
layout: default
title: "Honors & Programs"
permalink: /honors/
description: "Selected competition awards, technical programs, and academic distinctions of Houji Du."
---

<main class="research-page research-page--wide research-page--decorated research-page--honors" id="main" role="main">
  <div class="library-icon-motif" aria-hidden="true"><i class="fas fa-trophy"></i><i class="fas fa-medal"></i><i class="fas fa-award"></i><i class="fas fa-certificate"></i></div>
  <header class="academic-page-hero">
    <p class="section-kicker"><i class="fas fa-award" aria-hidden="true"></i> Honors & programs</p>
    <h1>Technical work under real constraints.</h1>
    <div class="academic-page-hero__grid">
      <p class="academic-page-hero__lead">My competition achievements demonstrate end-to-end technical execution across sensing, modeling, implementation, debugging, and system-level evaluation.</p>
      <p>Featured competition work spans multimodal AI and autonomous robotics, combining representation learning with deployment-oriented engineering under real constraints.</p>
    </div>
  </header>

  <section class="story-list" aria-label="Competition stories">
    {% for item in site.data.home.featured_honors %}
    <article class="award-story">
      <div class="award-story__index"><span>{{ item.year }}</span><div class="award-story__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></div></div>
      <div class="award-story__body">
        <p class="section-kicker">{{ item.detail }}</p>
        <h2>{{ item.title }}</h2>
        <div class="award-story__grid">
          <div><h3><i class="fas fa-bullseye" aria-hidden="true"></i> Challenge</h3><p>{{ item.challenge }}</p></div>
          <div><h3><i class="fas fa-user" aria-hidden="true"></i> My role</h3><p>{{ item.my_role }}</p></div>
          <div><h3><i class="fas fa-code" aria-hidden="true"></i> Technical contribution</h3><p>{{ item.technical_contribution }}</p></div>
          <div><h3><i class="fas fa-lightbulb" aria-hidden="true"></i> Why it matters</h3><p>{{ item.why_it_matters }}</p></div>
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
    <div class="section-heading"><p class="section-kicker"><i class="fas fa-cogs" aria-hidden="true"></i> Selective technical formation</p><h2>Programs that shaped how I build.</h2></div>
    <div class="credential-grid">
      {% for item in site.data.home.programs %}
      <article class="credential-card">
        <div class="credential-card__art credential-card__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></div>
        <p class="credential-card__period">{{ item.period }}</p>
        <h3>{{ item.title }}</h3>
        <p class="credential-card__org">{{ item.organization }}</p>
        <p>{{ item.description }}</p>
        {% if item.source_url %}<p><a class="text-link" href="{{ item.source_url | escape }}">LinkedIn honors <span aria-hidden="true">↗</span></a></p>{% endif %}
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="research-page__section">
    <div class="section-heading"><p class="section-kicker"><i class="fas fa-medal" aria-hidden="true"></i> Academic distinctions</p><h2>Repeated academic recognition.</h2></div>
    <div class="compact-list compact-list--wide">
      {% for item in site.data.home.honors %}
      <article class="compact-item compact-item--icon"><span class="compact-item__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span><span>{{ item.year }}</span><div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div></article>
      {% endfor %}
    </div>
  </section>

  <nav class="page-link-grid" aria-label="Related pages">
    <a class="page-link-card" href="{{ base_path }}/research/"><span class="page-link-card__icon" aria-hidden="true"><i class="fas fa-flask"></i></span><span>Research</span><strong>Research agenda</strong><span class="page-link-card__arrow" aria-hidden="true">→</span></a>
    <a class="page-link-card" href="{{ base_path }}/experience/"><span class="page-link-card__icon" aria-hidden="true"><i class="fas fa-flask"></i></span><span>Experience</span><strong>Research focus across roles</strong><span class="page-link-card__arrow" aria-hidden="true">→</span></a>
    <a class="page-link-card" href="{{ base_path }}/cv/"><span class="page-link-card__icon" aria-hidden="true"><i class="fas fa-file-alt"></i></span><span>CV</span><strong>Full compact record</strong><span class="page-link-card__arrow" aria-hidden="true">→</span></a>
  </nav>
</main>
