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

<section class="home-hero" aria-labelledby="home-title">

  <div class="home-hero__copy">
    <p class="eyebrow">{{ site.data.home.hero.eyebrow }}</p>
    <h1 id="home-title">{{ site.data.home.hero.title }}</h1>
    <p class="home-hero__lead">{{ site.data.home.hero.lead }}</p>
    <p class="home-hero__sublead">{{ site.data.home.hero.sublead }}</p>

    <div class="home-actions" aria-label="Primary links">
      <a class="home-button home-button--primary" href="{{ base_path }}/research/">Explore research</a>
      <a class="home-button" href="{{ base_path }}/publications/">Publications</a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="{{ base_path }}/cv/">CV</a>
    </div>
  </div>

  <figure class="home-portrait">
    <div class="home-portrait__halo" aria-hidden="true"></div>
    <div class="home-portrait__frame">
      <img src="{{ base_path }}/images/myphoto.jpg" alt="Portrait of Houji Du" loading="eager" fetchpriority="high">
    </div>
    <figcaption>Structured ML · Tensor Learning · Scientific Computing</figcaption>
  </figure>
</section>

<nav class="home-module-nav" aria-label="Explore the site">
  <a class="home-module-card" href="{{ base_path }}/research/">
    <span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-project-diagram"></i></span>
    <span class="home-module-card__text"><small>Research</small><strong>Agenda & project map</strong></span>
    <span class="home-module-card__arrow" aria-hidden="true">→</span>
  </a>
  <a class="home-module-card" href="{{ base_path }}/publications/">
    <span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-book-open"></i></span>
    <span class="home-module-card__text"><small>Papers</small><strong>Selected publications</strong></span>
    <span class="home-module-card__arrow" aria-hidden="true">→</span>
  </a>
  <a class="home-module-card" href="{{ base_path }}/experience/">
    <span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-route"></i></span>
    <span class="home-module-card__text"><small>Experience</small><strong>Research trajectory</strong></span>
    <span class="home-module-card__arrow" aria-hidden="true">→</span>
  </a>
  <a class="home-module-card" href="{{ base_path }}/honors/">
    <span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-trophy"></i></span>
    <span class="home-module-card__text"><small>Honors</small><strong>Competitions & credentials</strong></span>
    <span class="home-module-card__arrow" aria-hidden="true">→</span>
  </a>
</nav>

<section class="home-section home-about section-with-mark" id="about" aria-labelledby="about-heading">
  <span class="section-margin-mark" aria-hidden="true">01 / PROFILE</span>
  <div class="section-heading">
    <p class="section-kicker">About</p>
    <h2 id="about-heading">{{ site.data.home.about.heading }}</h2>
  </div>
  <div class="home-about__copy">
    <p>{{ site.data.home.about.body }}</p>
    <p>{{ site.data.home.about.background }}</p>
  </div>
</section>

<section class="home-section section-with-mark" id="research" aria-labelledby="research-heading">
  <span class="section-margin-mark" aria-hidden="true">02 / RESEARCH</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Research</p>
      <h2 id="research-heading">Learning problems with structure already inside them.</h2>
    </div>
    <div>
      <p class="section-intro">I work across multilinear structure, continuous representations, and temporal state change. The common goal is not a single application domain, but a reusable way of thinking about representation.</p>
      <p class="section-intro-link"><a href="{{ base_path }}/research/">Research agenda & projects <span aria-hidden="true">→</span></a></p>
    </div>
  </div>

  <div class="research-theme-grid">
    {% for theme in site.data.home.research_themes %}
    <article class="research-theme">
      <span class="research-theme__number">{{ theme.number }}</span>
      <h3>{{ theme.title }}</h3>
      <p>{{ theme.text }}</p>
    </article>
    {% endfor %}
  </div>

  <div class="research-visual-band">
    <div class="research-visual-band__art research-visual-band__icon" aria-hidden="true"><i class="fas fa-project-diagram"></i></div>
    <div class="research-visual-band__copy">
      <p class="section-kicker">A recurring idea</p>
      <p class="research-visual-band__statement">Store global structure compactly; let variation happen where the problem actually varies.</p>
      <p>This connects my work on constrained tensors, implicit representations, representative subspaces, and longitudinal state transitions.</p>
    </div>
  </div>
</section>

<section class="home-section section-with-mark" id="publications" aria-labelledby="publications-heading">
  <span class="section-margin-mark" aria-hidden="true">03 / PAPERS</span>
  <div class="section-heading section-heading--split section-heading--align-end">
    <div>
      <p class="section-kicker">Selected publications</p>
      <h2 id="publications-heading">Methods with a structural point of view.</h2>
    </div>
    <a class="section-link" href="{{ base_path }}/publications/">Full publication page <span aria-hidden="true">→</span></a>
  </div>
  <div class="publication-list publication-list--cards publication-list--home">
    {% for pub in site.data.home.selected_publications %}{% include publication-entry.html pub=pub %}{% endfor %}
  </div>
</section>

<section class="home-section home-preview section-with-mark" aria-labelledby="trajectory-heading">
  <span class="section-margin-mark" aria-hidden="true">04 / TRAJECTORY</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Research trajectory</p>
      <h2 id="trajectory-heading">An expanding research focus across multiple settings.</h2>
    </div>
    <p class="section-intro">The experiences shown here are representative rather than exhaustive. Together they illustrate my current focus on structured representation learning, scientific ML, and temporal decision modeling across multiple research settings.</p>
  </div>
  <div class="preview-stack">
    {% for item in site.data.home.experience %}
    <article class="preview-row">
      <span class="preview-row__date">{{ item.period }}</span>
      <div><p class="preview-row__eyebrow">{{ item.emphasis }}</p><h3>{{ item.organization }}</h3><p>{{ item.text }}</p></div>
    </article>
    {% endfor %}
  </div>
  <div class="page-link-grid page-link-grid--two">
    <a class="page-link-card" href="{{ base_path }}/experience/"><span>Research experience</span><strong>How the research line developed</strong><i>→</i></a>
    <a class="page-link-card" href="{{ base_path }}/teaching/"><span>Teaching</span><strong>AI/ML, project design, and mathematical modeling</strong><i>→</i></a>
  </div>
</section>

<section class="home-section section-with-mark" id="honors" aria-labelledby="honors-heading">
  <span class="section-margin-mark" aria-hidden="true">05 / RECOGNITION</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Selected recognition</p>
      <h2 id="honors-heading">Research ideas tested beyond the paper.</h2>
    </div>
    <div>
      <p class="section-intro">My two national competition results represent different forms of technical execution: an end-to-end multimodal AI system and a real-time autonomous robotics system.</p>
      <p class="section-intro-link"><a href="{{ base_path }}/honors/">Competition stories & credentials <span aria-hidden="true">→</span></a></p>
    </div>
  </div>
  <div class="award-grid award-grid--home">
    {% for item in site.data.home.featured_honors %}
    <article class="award-card">
      <div class="award-card__art award-card__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></div>
      <div class="award-card__body">
        <p class="award-card__year">{{ item.year }}</p>
        <h3>{{ item.title }}</h3>
        <p class="award-card__detail">{{ item.detail }}</p>
        <p>{{ item.why_it_matters }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section home-dual section-with-mark" aria-label="Education and credentials">
  <span class="section-margin-mark" aria-hidden="true">06 / FORMATION</span>
  <div class="home-dual__column">
    <div class="section-heading"><p class="section-kicker">Technical formation</p><h2>Selective programs.</h2></div>
    <div class="credential-mini-list">
      {% for item in site.data.home.programs %}
      <article class="credential-mini"><span class="credential-mini__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span><div><p>{{ item.period }}</p><h3>{{ item.title }}</h3><span>{{ item.organization }}</span></div></article>
      {% endfor %}
    </div>
    <p class="section-intro-link"><a href="{{ base_path }}/honors/">View honors & programs <span aria-hidden="true">→</span></a></p>
  </div>

  <div class="home-dual__column" id="education">
    <div class="section-heading"><p class="section-kicker">Education</p><h2>Academic path.</h2></div>
    <div class="compact-list">
      {% for item in site.data.home.education %}
      <article class="compact-item"><span>{{ item.period }}</span><div><h3>{{ item.institution }}</h3><p>{{ item.degree }}</p><p class="compact-item__muted">{{ item.location }}</p></div></article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section home-contact" id="contact" aria-labelledby="contact-heading">
  <p class="section-kicker">Contact</p>
  <h2 id="contact-heading">Interested in structured learning problems?</h2>
  <p>I am interested in conversations around representation learning, tensor and scientific ML, multimodal learning, temporal modeling, and adjacent machine-learning problems.</p>
  <div class="home-actions">
    <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
    <a class="home-button" href="{{ base_path }}/cv/">CV</a>
  </div>
</section>
