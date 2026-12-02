---
layout: default
title: "Research"
permalink: /research/
description: "Research by Houji Du in structured representation learning, tensor methods, scientific ML, and temporal learning."
---
{% assign research = site.data.research %}
{% assign publications_url = '/publications/' | relative_url %}
<main class="profile-inner profile-research" id="main" data-research>
  <header class="profile-publications__header">
    <h1>Research</h1>
    <p class="profile-research__lead">How can models use the structure already present in the data?</p>
    <p>I study how low-rank factors, shared subspaces, and temporal continuity can help models learn from scientific measurements, neural signals, and long sequences.</p>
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
</main>
<script defer src="{{ '/assets/js/profile-research.js' | relative_url }}"></script>
