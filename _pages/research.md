---
layout: default
title: "Research"
permalink: /research/
description: "Research by Houji Du on relational and temporal modeling, long sequences, and structured representations for scientific and multimodal data."
---
{% assign research = site.data.research %}
{% assign publications_url = '/publications/' | relative_url %}
{% assign honors_url = '/honors/' | relative_url %}
<main class="profile-inner profile-research" id="main" data-research>
  <header class="profile-publications__header">
    <h1>Research</h1>
    <p class="profile-research__lead">Which relationships should a model preserve when it compresses data or predicts change?</p>
    <p>I study how to model interactions across long histories efficiently and how to predict updates to an evolving state. Recommendation is one setting where user–item interactions, item co-occurrence, and event order can inform predictions. My two papers accepted to AAAI 2027 examine click prediction from long behavior histories and prescription transitions across visits.</p>
    <p>For scientific and multimodal data, I use tensor methods to learn shared subspaces and study how structural constraints affect the learned factors.</p>
    <div class="profile-actions">
      <a href="#applied-systems">Robotics and physical systems <span aria-hidden="true">↓</span></a>
    </div>
  </header>

  <section class="profile-section" aria-labelledby="research-directions">
    <header class="profile-section__heading">
      <h2 id="research-directions">Research directions</h2>
    </header>
    <nav class="research-directions" aria-labelledby="research-directions">
      {% for direction in research.directions %}
      <a class="research-direction" href="#{{ direction.id }}" data-research-jump>
        <img src="{{ direction.image | relative_url }}" width="1200" height="800" alt="">
        <span class="research-direction__copy">
          <strong>{{ direction.title | escape }} <span aria-hidden="true">↓</span></strong>
          <span>{{ direction.question | escape }}</span>
        </span>
      </a>
      {% endfor %}
    </nav>
  </section>

  <section class="profile-section" id="projects" aria-labelledby="research-projects">
    <header class="profile-section__heading">
      <h2 id="research-projects">Projects</h2>
      <a href="{{ publications_url }}">All publications <span aria-hidden="true">→</span></a>
    </header>

    <div class="research-keywords" data-research-keywords-panel hidden>
      <div class="paper-filters" role="group" aria-label="Filter projects by keyword">
        <button type="button" data-research-filter="all" aria-pressed="true">All projects</button>
        {% for keyword in research.keywords %}
        <button type="button" data-research-filter="{{ keyword[0] }}" aria-pressed="false">{{ keyword[1] | escape }}</button>
        {% endfor %}
      </div>
      <p class="research-keywords__count" role="status" data-research-count></p>
    </div>

    {% for direction in research.directions %}
    <section class="research-projects" id="{{ direction.id }}" aria-labelledby="{{ direction.id }}-heading" data-research-group>
      <header class="research-projects__heading">
        <h3 id="{{ direction.id }}-heading">{{ direction.title | escape }}</h3>
      </header>
      <div class="profile-inner-grid research-projects__grid">
        {% for project in direction.projects %}
        <article class="profile-inner-card research-project-card" id="{{ project.id }}" data-research-project data-research-keywords="{{ project.keywords | join: ' ' }}">
          {% if project.status %}<p class="profile-eyebrow">{{ project.status | escape }}</p>{% endif %}
          <h4>{{ project.title | escape }}</h4>
          <dl class="research-project-card__notes">
            <div>
              <dt>Research question</dt>
              <dd>{{ project.question | escape }}</dd>
            </div>
            <div>
              <dt>Approach</dt>
              <dd>{{ project.method | escape }}</dd>
            </div>
          </dl>
          <ul class="research-project-card__keywords" aria-label="Keywords">
            {% for keyword in project.keywords %}<li data-research-tag="{{ keyword }}"><span>{{ research.keywords[keyword] | escape }}</span></li>{% endfor %}
          </ul>
          {% if project.papers %}
          <ul class="research-project-card__papers" aria-label="Related papers">
            {% for paper_id in project.papers %}
            {% assign paper = site.data.home.selected_publications | where: "id", paper_id | first %}
            {% if paper %}
            <li><a href="{{ publications_url }}#paper-{{ paper.id }}">{{ paper.short_title | escape }} <span>· {{ paper.venue_short | escape }}</span> <span aria-hidden="true">→</span></a></li>
            {% endif %}
            {% endfor %}
          </ul>
          {% endif %}
        </article>
        {% endfor %}
      </div>
    </section>
    {% endfor %}
  </section>

  <section class="profile-section" id="applied-systems" aria-labelledby="applied-systems-heading">
    <header class="profile-section__heading">
      <h2 id="applied-systems-heading">Robotics and physical systems</h2>
    </header>
    <p class="research-systems__intro">I work on how sensing and perception inform downstream decisions in systems that operate with real hardware.</p>
    <div class="profile-inner-grid">
      {% for system in research.applied_systems %}
      {% assign honor = site.data.home.featured_honors | where: 'id', system.honor | first %}
      {% assign award = honor.detail | split: ' · ' | first %}
      <article class="profile-inner-card research-system">
        <img src="{{ honor.image | relative_url }}" width="1080" height="720" alt="" loading="lazy" decoding="async">
        <div class="research-system__copy">
          <p class="profile-eyebrow">{{ award | escape }} · {{ honor.year | escape }}</p>
          <h3>{{ system.title | escape }}</h3>
          <p>{{ system.contribution | escape }}</p>
          <a href="{{ honors_url }}#{{ honor.id | escape }}">{{ honor.title | escape }} <span aria-hidden="true">→</span></a>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
</main>
<script defer src="{{ '/assets/js/profile-research.js' | relative_url }}"></script>
