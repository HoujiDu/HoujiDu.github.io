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
    <nav class="profile-actions" aria-label="Profile links">
      <a class="profile-action" href="#publications">Publications <span aria-hidden="true">↓</span></a>
      <a href="{{ '/cv/' | relative_url }}">CV <span aria-hidden="true">↗</span></a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      <a href="https://www.linkedin.com/in/houji-du">LinkedIn</a>
    </nav>
  </div>
  <figure class="profile-visual">
    <div class="profile-visual__header">
      <span>Feature projection</span><span>PCA · 2D</span>
    </div>
    <img src="{{ '/images/visuals/digits-pca.webp' | relative_url }}" width="1200" height="760" fetchpriority="high" alt="Scatter plot of the first two principal components for samples of the digits 0, 1, 5, and 6. Colors identify the digit classes.">
    <figcaption><span>Handwritten digits · 723 samples</span><span><a href="https://doi.org/10.24432/C50P49">Alpaydin &amp; Kaynak, 1998</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a></span></figcaption>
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
</script>
