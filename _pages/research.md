---
layout: default
title: "Research"
permalink: /research/
description: "Research agenda of Houji Du in structured representation learning, tensor methods, scientific ML, and temporal learning."
---

<main class="research-page research-page--wide research-page--decorated" id="main" role="main">
  <header class="academic-page-hero">
    <p class="section-kicker">Research</p>
    <h1>Structure as an inductive bias.</h1>
    <div class="academic-page-hero__grid">
      <p class="academic-page-hero__lead">I study representations that preserve the structure already present in a learning problem—multilinear geometry, low-dimensional subspaces, irregular coordinates, temporal continuity, or cross-subject commonality.</p>
      <p>The application domains change, but the technical question stays consistent: <strong>what should the model keep invariant, what should it allow to vary, and where should that structure enter the representation?</strong></p>
    </div>
  </header>

  <section class="research-axis" aria-label="Research directions">
    {% for theme in site.data.home.research_themes %}
    <article class="research-axis__item">
      <div class="research-axis__mark">{{ theme.number }}</div>
      <div><p class="section-kicker">Research axis</p><h2>{{ theme.title }}</h2><p>{{ theme.text }}</p></div>
    </article>
    {% endfor %}
  </section>

  <section class="research-page__section research-narrative">
    <div class="section-heading section-heading--split">
      <div><p class="section-kicker">Current focus</p><h2>Representative projects within a broader research program.</h2></div>
      <p class="section-intro">The projects shown here are representative rather than exhaustive. What unifies them is a focus on how representation choices control stability, flexibility, and data efficiency across different kinds of structured data.</p>
    </div>
    <div class="research-project-list research-project-list--expanded">
      {% for project in site.data.home.research_projects %}
      <article class="research-project">
        <p class="research-project__label">{{ project.label }}</p>
        <div><h3>{{ project.title }}</h3><span class="status-chip">{{ project.status }}</span></div>
        <p>{{ project.text }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="research-page__section research-principle-panel">
    <div class="research-principle-panel__art research-principle-panel__icon" aria-hidden="true"><i class="fas fa-project-diagram"></i></div>
    <div><p class="section-kicker">Working principle</p><h2>Compact global structure; controlled local flexibility.</h2><p>This is the recurring design pattern behind my tensor, implicit-representation, subspace, and temporal-modeling work. Rather than asking a model to learn every dependency from scratch, I try to identify the structure that is stable enough to encode and the variation that must remain learnable.</p></div>
  </section>

  <nav class="page-link-grid" aria-label="Related pages">
    <a class="page-link-card" href="{{ base_path }}/publications/"><span>Publications</span><strong>See the published methods and findings</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/experience/"><span>Experience</span><strong>See where these research threads developed</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/cv/"><span>CV</span><strong>Compact academic record</strong><i>→</i></a>
  </nav>
</main>
