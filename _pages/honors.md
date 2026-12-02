---
layout: default
title: "Honors & Programs"
permalink: /honors/
description: "Selected competition awards, technical programs, and academic distinctions of Houji Du."
---

<main class="profile-inner" id="main" role="main">
  <header class="profile-publications__header">
    <h1>Honors &amp; programs</h1>
    <p>Competition awards in multimodal AI and autonomous robotics, selected technical programs, and academic distinctions.</p>
    <nav class="profile-actions" aria-label="Related pages">
      <a href="{{ '/research/' | relative_url }}">Research &amp; projects <span aria-hidden="true">→</span></a>
      <a href="{{ '/experience/' | relative_url }}">Research experience <span aria-hidden="true">→</span></a>
      <a href="{{ '/cv/' | relative_url }}">CV <span aria-hidden="true">→</span></a>
    </nav>
  </header>

  <section class="profile-section" aria-labelledby="competition-heading">
    <header class="profile-section__heading">
      <h2 id="competition-heading">Competition awards</h2>
    </header>
    <div class="profile-awards-grid">
      {% for item in site.data.home.featured_honors %}
      {% assign award = item.detail | split: ' · ' | first %}
      <article class="profile-award-card" id="{{ item.id | escape }}">
        <div class="profile-award-card__art">
          <img src="{{ item.image | relative_url }}" width="1080" height="720" alt="" loading="lazy" decoding="async">
        </div>
        <div class="profile-award-card__copy">
          <p class="profile-award-card__meta"><strong>{{ award | escape }}</strong><span>{{ item.year | escape }}</span></p>
          <h3>{{ item.title | escape }}</h3>
          <p>{{ item.detail | remove_first: award | remove_first: ' · ' | escape }}</p>
          <dl class="profile-award-card__facts">
            <div>
              <dt>Challenge</dt>
              <dd>{{ item.challenge | escape }}</dd>
            </div>
            <div>
              <dt>My role</dt>
              <dd>{{ item.my_role | escape }}</dd>
            </div>
            <div>
              <dt>Technical contribution</dt>
              <dd>{{ item.technical_contribution | escape }}</dd>
            </div>
            <div>
              <dt>Why it matters</dt>
              <dd>{{ item.why_it_matters | escape }}</dd>
            </div>
          </dl>
          <div class="profile-actions">
            <a href="{{ item.source_url | escape }}" target="_blank" rel="noopener noreferrer">{{ item.source_label | escape }} <span aria-hidden="true">↗</span></a>
            {% if item.secondary_url %}
            <a href="{{ item.secondary_url | escape }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label | escape }} <span aria-hidden="true">↗</span></a>
            {% endif %}
          </div>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="programs-heading">
    <header class="profile-section__heading">
      <h2 id="programs-heading">Technical programs</h2>
    </header>
    <div class="profile-inner-grid profile-honor-programs">
      {% for item in site.data.home.programs %}
      <article class="profile-inner-card{% if item.image %} profile-program-card--illustrated{% endif %}" id="{{ item.id | escape }}">
        {% if item.image %}
        <img class="profile-program-card__art" src="{{ item.image | relative_url }}" width="1080" height="720" alt="" loading="lazy" decoding="async">
        {% endif %}
        <div>
          <p class="profile-eyebrow">{{ item.period | escape }}</p>
          <h3>{{ item.title | escape }}</h3>
          <p><strong>{{ item.organization | escape }}</strong></p>
          <p>{{ item.description | escape }}</p>
          {% if item.source_url %}
          <div class="profile-actions">
            <a href="{{ item.source_url | escape }}">LinkedIn honors <span aria-hidden="true">↗</span></a>
          </div>
          {% endif %}
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="distinctions-heading">
    <header class="profile-section__heading">
      <h2 id="distinctions-heading">Academic distinctions</h2>
    </header>
    <div class="profile-distinction-panel">
      <img src="{{ '/images/visuals/honor-scholarships.webp' | relative_url }}" width="1080" height="720" alt="" loading="lazy" decoding="async">
      <div class="profile-inner-list">
        {% for item in site.data.home.honors %}
        <article id="{{ item.id | escape }}">
          <p class="profile-eyebrow">{{ item.year | escape }}</p>
          <div>
            <h3>{{ item.title | escape }}</h3>
            <p>{{ item.detail | escape }}</p>
          </div>
        </article>
        {% endfor %}
      </div>
    </div>
  </section>
</main>
