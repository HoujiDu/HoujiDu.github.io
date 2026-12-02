---
layout: default
title: "CV"
permalink: /cv/
description: "Selected curriculum vitae for Houji Du."
redirect_from:
  - /resume
---

<main class="profile-inner" id="main" role="main">
  <header class="profile-publications__header">
    <p class="profile-eyebrow">Curriculum vitae</p>
    <h1>Houji Du</h1>
    <p>M.S.E. Scientific Computing student at the University of Pennsylvania working on structured machine learning, representation learning, tensor methods, scientific machine learning, and temporal modeling.</p>
    <nav class="profile-actions" aria-label="Contact and profile links">
      <a href="mailto:{{ site.author.email | escape }}">{{ site.author.email | escape }}</a>
      <a href="https://github.com/{{ site.author.github | escape }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <a href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      <a href="{{ '/publications/' | relative_url }}">Publications <span aria-hidden="true">→</span></a>
    </nav>
  </header>

  <section class="profile-section" aria-labelledby="education-heading">
    <header class="profile-section__heading">
      <h2 id="education-heading">Education</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.education %}
      <article>
        <p class="profile-eyebrow">{{ item.period | escape }}</p>
        <div>
          <h3>{{ item.institution | escape }}</h3>
          <p>{{ item.degree | escape }} · {{ item.location | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="experience-heading">
    <header class="profile-section__heading">
      <h2 id="experience-heading">Research experience</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.experience %}
      <article>
        <p class="profile-eyebrow">{{ item.period | escape }}</p>
        <div>
          <h3>{{ item.role | escape }}</h3>
          <p><strong>{{ item.organization | escape }}</strong></p>
          <p>{{ item.text | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="publications-heading">
    <header class="profile-section__heading">
      <h2 id="publications-heading">Publications</h2>
    </header>
    <div class="profile-inner-list">
      {% include ordered-publications.html %}
      {% for pub in ordered_publications %}
      <article>
        <p class="profile-eyebrow">{{ pub.year | escape }}</p>
        <div>
          <h3>{{ pub.title | escape }}</h3>
          <p>{{ pub.authors_html }}</p>
          {% if pub.author_note %}<p>{{ pub.author_note }}</p>{% endif %}
          <p>
            <em>{{ pub.venue | escape }}</em>
            {% if pub.note == "Accepted" %} · {{ pub.note | escape }}{% endif %}
            {% if pub.url and pub.link_label %}
            · <a href="{{ pub.url | escape }}" target="_blank" rel="noopener noreferrer">{{ pub.link_label | escape }} <span aria-hidden="true">↗</span></a>
            {% endif %}
          </p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="teaching-heading">
    <header class="profile-section__heading">
      <h2 id="teaching-heading">Teaching</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.teaching %}
      <article>
        <p class="profile-eyebrow">{{ item.period | escape }}</p>
        <div>
          <h3>{{ item.role | escape }}</h3>
          <p><strong>{{ item.organization | escape }}</strong></p>
          <p>{{ item.text | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="honors-heading">
    <header class="profile-section__heading">
      <h2 id="honors-heading">Honors &amp; programs</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.featured_honors %}
      <article>
        <p class="profile-eyebrow">{{ item.year | escape }}</p>
        <div>
          <h3>{{ item.title | escape }}</h3>
          <p>{{ item.detail | escape }}</p>
          <p>
            <a href="{{ item.source_url | escape }}" target="_blank" rel="noopener noreferrer">{{ item.source_label | escape }} <span aria-hidden="true">↗</span></a>
            {% if item.secondary_url %}
            · <a href="{{ item.secondary_url | escape }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label | escape }} <span aria-hidden="true">↗</span></a>
            {% endif %}
          </p>
        </div>
      </article>
      {% endfor %}

      {% for item in site.data.home.programs %}
      <article>
        <p class="profile-eyebrow">{{ item.period | escape }}</p>
        <div>
          <h3>{{ item.title | escape }}</h3>
          <p><strong>{{ item.organization | escape }}</strong></p>
          <p>{{ item.description | escape }}</p>
        </div>
      </article>
      {% endfor %}

      {% for item in site.data.home.honors %}
      <article>
        <p class="profile-eyebrow">{{ item.year | escape }}</p>
        <div>
          <h3>{{ item.title | escape }}</h3>
          <p>{{ item.detail | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="foundations-heading">
    <header class="profile-section__heading">
      <h2 id="foundations-heading">Selected academic foundations</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.foundations %}
      <article>
        <p class="profile-eyebrow">{{ item.label | escape }}</p>
        <div>
          <p>{{ item.value | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>

  <section class="profile-section" aria-labelledby="skills-heading">
    <header class="profile-section__heading">
      <h2 id="skills-heading">Technical toolkit</h2>
    </header>
    <div class="profile-inner-list">
      {% for item in site.data.home.skills %}
      <article>
        <p class="profile-eyebrow">{{ item.group | escape }}</p>
        <div>
          <p>{{ item.items | escape }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </section>
</main>
