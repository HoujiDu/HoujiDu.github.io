---
layout: default
title: "Research Experience"
permalink: /experience/
description: "Research experience of Houji Du across structured machine learning, scientific ML, tensor representations, and temporal recommendation."
---

<main class="research-page research-page--wide research-page--decorated" id="main" role="main">
  <div class="research-page__motif" aria-hidden="true"><img src="{{ base_path }}/images/visuals/academic-motif.svg" alt=""></div>
  <header class="academic-page-hero">
    <p class="section-kicker">Research experience</p>
    <h1>A research line built across representations.</h1>
    <div class="academic-page-hero__grid">
      <p class="academic-page-hero__lead">My research experience has moved from constrained tensor factorization, to continuous representations for irregular data, to temporal recommendation and prescription-transition modeling.</p>
      <p>I present these roles as a trajectory rather than a list of affiliations: each one changed the way I think about what a representation should preserve.</p>
    </div>
  </header>

  <section class="experience-matrix">
    {% for item in site.data.home.experience %}
    <article class="experience-entry">
      <div class="experience-entry__side"><span>{{ item.period }}</span><em>{{ item.emphasis }}</em></div>
      <div class="experience-entry__main">
        <p class="section-kicker">{{ item.organization }}</p>
        <h2>{{ item.role }}</h2>
        <p class="experience-entry__location">{{ item.location }}</p>
        <p>{{ item.text }}</p>
      </div>
    </article>
    {% endfor %}
  </section>

  <section class="research-page__section page-callout">
    <p class="section-kicker">What connects the roles</p>
    <h2>Representation before prediction.</h2>
    <p>Across these projects, I repeatedly found that the hardest question is often not the final classifier or decoder. It is how the state, signal, cohort, or coordinate domain should be represented before prediction begins.</p>
  </section>

  <nav class="page-link-grid" aria-label="Related pages">
    <a class="page-link-card" href="{{ base_path }}/research/"><span>Research</span><strong>The ideas behind the projects</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/publications/"><span>Publications</span><strong>Published results</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/teaching/"><span>Teaching</span><strong>Academic mentorship and instruction</strong><i>→</i></a>
  </nav>
</main>
