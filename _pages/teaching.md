---
layout: default
title: "Teaching"
permalink: /teaching/
description: "Teaching and academic mentorship by Houji Du in artificial intelligence, machine learning, engineering design, dynamics, and control."
---

<main class="research-page research-page--wide research-page--decorated research-page--teaching" id="main" role="main">
  <div class="library-icon-motif" aria-hidden="true"><i class="fas fa-chalkboard-teacher"></i><i class="fas fa-users"></i><i class="fas fa-brain"></i><i class="fas fa-cog"></i></div>
  <header class="academic-page-hero">
    <p class="section-kicker"><i class="fas fa-chalkboard-teacher" aria-hidden="true"></i> Teaching & mentorship</p>
    <h1>Turning methods into technical practice.</h1>
    <div class="academic-page-hero__grid">
      <p class="academic-page-hero__lead">My teaching work ranges from machine-learning laboratories to team engineering projects and mathematical problem solving.</p>
      <p>The common emphasis is reproducibility: students should be able to move from an abstract method to a working experiment, debug why it fails, and explain the technical choices they made.</p>
    </div>
  </header>

  <section class="teaching-page-grid">
    {% for item in site.data.home.teaching %}
    <article class="teaching-card teaching-card--large">
      <span class="teaching-card__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span>
      <div class="teaching-card__meta"><span>{{ item.period }}</span><span class="status-chip">{{ item.tag }}</span></div>
      <h2>{{ item.role }}</h2>
      <p class="teaching-card__org">{{ item.organization }}</p>
      <p>{{ item.text }}</p>
    </article>
    {% endfor %}
  </section>

  <section class="research-page__section page-callout">
    <p class="section-kicker"><i class="fas fa-graduation-cap" aria-hidden="true"></i> Mentorship style</p>
    <h2>Explain the model, reproduce the result, then improve it.</h2>
    <p>I value technical explanations that survive implementation. In lab and project settings, I therefore emphasize experiment design, debugging discipline, clear reporting, and the connection between mathematical assumptions and observed behavior.</p>
  </section>
</main>
