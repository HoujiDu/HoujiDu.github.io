---
layout: default
title: "Research Experience"
permalink: /experience/
description: "Research experience of Houji Du across structured machine learning, scientific ML, tensor representations, and temporal recommendation."
---

<main class="profile-inner" id="main" role="main">
  <header class="profile-publications__header">
    <h1>Research experience</h1>
    <p>My research spans structured representation learning, scientific machine learning, tensor methods, and temporal recommendation.</p>
    <nav class="profile-actions" aria-label="Related pages">
      <a href="{{ '/research/' | relative_url }}">Research &amp; projects <span aria-hidden="true">→</span></a>
      <a href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">→</span></a>
      <a href="{{ '/teaching/' | relative_url }}">Teaching <span aria-hidden="true">→</span></a>
    </nav>
  </header>

  <section class="profile-section" aria-labelledby="appointments-heading">
    <header class="profile-section__heading">
      <h2 id="appointments-heading">Research appointments</h2>
    </header>
    <div class="profile-inner-grid">
      {% for item in site.data.home.experience %}
      <article class="profile-inner-card">
        <p class="profile-eyebrow">{{ item.period | escape }}</p>
        <h3>{{ item.role | escape }}</h3>
        <p><strong>{{ item.organization | escape }}</strong> · {{ item.location | escape }}</p>
        <p>{{ item.text | escape }}</p>
        <p class="profile-eyebrow">{{ item.emphasis | escape }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="technical-focus-heading">
    <header class="profile-section__heading">
      <h2 id="technical-focus-heading">Representation before prediction</h2>
    </header>
    <div class="profile-inner-card">
      <p>Across these roles, I study how to represent high-dimensional, irregular, multimodal, and longitudinal data. I look for ways to encode structure already present in a signal, cohort, or coordinate domain so models can use it for prediction and decision-making.</p>
    </div>
  </section>
</main>
