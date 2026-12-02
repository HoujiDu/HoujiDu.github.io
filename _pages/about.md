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
      <a href="{{ '/cv/' | relative_url }}">CV</a>
      <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      <a href="https://www.linkedin.com/in/houji-du">LinkedIn</a>
    </nav>
  </div>
  <section class="field-board" aria-labelledby="field-title">
    <div class="study-tabs" role="group" aria-label="Choose a research illustration"><button type="button" data-study="entropy" aria-pressed="true">ICTD</button><button type="button" data-study="modes" aria-pressed="false">FCTD</button></div>
    <h2 id="field-title">Entanglement entropy</h2>
    <p class="field-description">ICTD evaluates entanglement in extracted DTI features.</p>
    <div class="field-interactive" hidden>
      <canvas role="img" aria-label="Illustrative Schmidt spectrum"></canvas>
      <div class="field-controls">
        <div class="spectrum-controls"><label>Spectral spread<input type="range" min="0" max="100" value="36"></label><button type="button" data-field-toggle aria-label="Play spectrum animation">▷</button></div>
        <div class="mode-controls" hidden><label>Mode 1<input type="range" min="15" max="90" value="32"></label><label>Mode 2<input type="range" min="15" max="90" value="61"></label><label>Mode 3<input type="range" min="15" max="90" value="90"></label></div>
      </div>
    </div>
    <div class="field-footer"><a class="field-paper" data-paper="diffusion" data-plate="0" href="#paper-diffusion">ICTD · ICME 2025 ↘</a><output class="field-readout"></output></div>
  </section>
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
<script type="module" src="{{ '/assets/js/profile-field.js' | relative_url }}"></script>
