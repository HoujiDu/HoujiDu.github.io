---
layout: default
title: "Teaching"
permalink: /teaching/
description: "Teaching and academic mentorship by Houji Du in artificial intelligence, machine learning, engineering design, dynamics, and control."
---

<main class="profile-inner" id="main" role="main">
  <header class="profile-publications__header profile-illustrated-intro">
    <div>
      <h1>Teaching</h1>
      <p class="profile-teaching-intro__role">Teaching assistant</p>
      <p>I help students debug experiments, make modeling decisions, and turn technical ideas into working projects.</p>
    </div>
    <figure>
      <img src="{{ '/images/visuals/teaching-ta.webp' | relative_url }}" width="1080" height="720" alt="A teaching assistant and a student working together at a lab workstation.">
    </figure>
  </header>

  <section class="profile-section" aria-labelledby="teaching-appointments-heading">
    <header class="profile-section__heading">
      <h2 id="teaching-appointments-heading">Teaching appointments</h2>
    </header>
    <div class="profile-inner-grid">
      {% for item in site.data.home.teaching %}
      <article class="profile-inner-card">
        <p class="profile-eyebrow">{{ item.period | escape }} · {{ item.tag | escape }}</p>
        <h3>{{ item.role | escape }}</h3>
        <p><strong>{{ item.organization | escape }}</strong></p>
        <p>{{ item.text | escape }}</p>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="teaching-approach-heading">
    <header class="profile-section__heading">
      <h2 id="teaching-approach-heading">Teaching approach</h2>
    </header>
    <div class="profile-inner-card">
      <p>I ask students to explain a method, reproduce a result, then improve it. In labs and projects, we focus on experimental design, debugging, and clear reporting so students can connect a model’s mathematical assumptions to its behavior and explain their technical choices.</p>
    </div>
  </section>
</main>
