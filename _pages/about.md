---
layout: home
permalink: /
title: "Houji Du — Structured Machine Learning & Representation Learning"
description: "Houji Du is an M.S.E. Scientific Computing student at the University of Pennsylvania working on structured machine learning, representation learning, tensor methods, and scientific ML."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="profile-intro" id="about" aria-labelledby="home-title">
  <div class="profile-intro__copy">
    <div class="profile-identity"><img class="profile-portrait" src="{{ '/images/myphoto.jpg' | relative_url }}" width="70" height="70" alt="Portrait of Houji Du"><p class="profile-affiliation">{{ site.data.home.hero.eyebrow }}</p></div>
    <h1 id="home-title">{{ site.data.home.hero.title }}</h1>
    <p class="profile-intro__lead">{{ site.data.home.hero.lead }}</p>
    <p class="profile-intro__description">{{ site.data.home.hero.sublead }}</p>
    <nav class="profile-keywords" aria-label="Research topics">
      <a href="{{ '/research/#representation' | relative_url }}" data-visual-topic="representation">Representation learning <span aria-hidden="true">↗</span></a>
      <a href="{{ '/research/#tensor' | relative_url }}" data-visual-topic="tensor">Tensor methods <span aria-hidden="true">↗</span></a>
      <a href="{{ '/research/#temporal' | relative_url }}" data-visual-topic="temporal">Temporal modeling <span aria-hidden="true">↗</span></a>
    </nav>
    <nav class="profile-actions" aria-label="Profile links">
      <a class="profile-action" href="#publications">Publications <span aria-hidden="true">↓</span></a>
      <a href="{{ '/cv/' | relative_url }}">CV <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      <a href="https://www.linkedin.com/in/houji-du">LinkedIn</a>
    </nav>
  </div>
  <figure class="profile-visual">
    <img src="{{ '/images/visuals/structured-ml-hero.webp' | relative_url }}" width="1320" height="880" fetchpriority="high" alt="A technology illustration for structured machine learning. A folded grid of blue cells connects to ordered layers of neural-network nodes.">
    <div class="profile-visual__overlays" aria-hidden="true">
      <span class="profile-visual__spot profile-visual__spot--representation"></span>
      <span class="profile-visual__spot profile-visual__spot--tensor"></span>
      <span class="profile-visual__spot profile-visual__spot--temporal"></span>
      <span class="profile-visual__note profile-visual__note--representation">Shared representations</span>
      <span class="profile-visual__note profile-visual__note--tensor">Low-rank structure</span>
      <span class="profile-visual__note profile-visual__note--temporal">Interactions across a sequence</span>
    </div>
  </figure>
</section>

<section class="profile-section" id="publications" aria-labelledby="publications-heading">
  <header class="profile-section__heading">
    <h2 id="publications-heading">Publications</h2>
    <a href="{{ '/publications/' | relative_url }}">Publication page <span aria-hidden="true">→</span></a>
  </header>
  {% include paper-gallery.html %}
</section>

{% include method-figures.html %}

<section class="profile-section" id="research" aria-labelledby="research-heading">
  <header class="profile-section__heading">
    <h2 id="research-heading">Research directions</h2>
    <a href="{{ '/research/' | relative_url }}">Research &amp; projects <span aria-hidden="true">→</span></a>
  </header>
  <div class="profile-topic-panel">
    <div class="profile-topics">
    {% for theme in site.data.home.research_themes %}
    <details class="profile-topic" name="research-directions"{% if forloop.first %} open{% endif %}>
      <summary>
        <i class="fas {{ theme.icon }}" aria-hidden="true"></i>
        <span>{{ theme.title | escape }}</span>
        <span class="profile-topic__chevron" aria-hidden="true"></span>
      </summary>
      <p>{{ theme.text | escape }}</p>
    </details>
    {% endfor %}
    </div>
    <div class="profile-topic-panel__art" aria-hidden="true"></div>
  </div>
</section>

<div class="profile-section profile-columns">
  <section id="education" aria-labelledby="education-heading">
    <header class="profile-section__heading">
      <h2 id="education-heading">Education</h2>
    </header>
    <div class="profile-timeline">
      {% for item in site.data.home.education %}
      <article>
        <h3>{{ item.institution | escape }}</h3>
        <p>{{ item.degree | escape }}</p>
        <p>{{ item.period | escape }}</p>
      </article>
      {% endfor %}
    </div>
  </section>
  <section id="experience" aria-labelledby="experience-heading">
    <header class="profile-section__heading">
      <h2 id="experience-heading">Research experience</h2>
      <a href="{{ '/experience/' | relative_url }}">Details <span aria-hidden="true">→</span></a>
    </header>
    <div class="profile-timeline">
      {% for item in site.data.home.experience %}
      <article>
        <h3>{{ item.organization | escape }}</h3>
        <p>{{ item.role | escape }}</p>
        <p>{{ item.period | escape }}</p>
      </article>
      {% endfor %}
    </div>
  </section>
</div>

<section class="profile-section" id="honors" aria-labelledby="honors-heading">
  <header class="profile-section__heading">
    <h2 id="honors-heading">Selected honors</h2>
    <a href="{{ '/honors/' | relative_url }}">Honors &amp; programs <span aria-hidden="true">→</span></a>
  </header>
  <dl class="profile-honors">
    {% assign credentials = site.data.home.programs | where: "featured", true %}
    {% for item in credentials %}
    <div>
      <dt>{{ item.title | escape }}</dt>
      <dd>{{ item.period | escape }} · {{ item.organization | escape }}</dd>
    </div>
    {% endfor %}
    {% for item in site.data.home.featured_honors %}
    <div>
      <dt>{{ item.title | escape }}</dt>
      <dd>{{ item.year }} · {{ item.detail | escape }}</dd>
    </div>
    {% endfor %}
  </dl>
</section>

<section class="profile-section" id="contact" aria-labelledby="contact-heading">
  <header class="profile-section__heading">
    <h2 id="contact-heading">Contact</h2>
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
  </header>
</section>

{% include profile-figure-viewer.html %}
