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
  <div class="hero-library-icons" aria-hidden="true"><i class="fas fa-cubes"></i><i class="fas fa-database"></i><i class="fas fa-flask"></i><i class="fas fa-clock"></i></div>
  <div class="home-hero__copy">
    <p class="eyebrow">{{ site.data.home.hero.eyebrow }}</p>
    <h1 id="home-title">{{ site.data.home.hero.title }}</h1>
    <p class="home-hero__lead">{{ site.data.home.hero.lead }}</p>
    <p class="home-hero__sublead">{{ site.data.home.hero.sublead }}</p>
    <div class="home-actions" aria-label="Primary links">
      <a class="home-button home-button--primary" href="{{ base_path }}/research/"><i class="fas fa-flask" aria-hidden="true"></i> Explore research</a>
      <a class="home-button" href="{{ base_path }}/publications/"><i class="fas fa-book-open" aria-hidden="true"></i> Publications</a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a>
      <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer"><i class="fab fa-linkedin-in" aria-hidden="true"></i> LinkedIn</a>
      <a class="home-button" href="{{ base_path }}/cv/"><i class="fas fa-file-alt" aria-hidden="true"></i> CV</a>
    </div>
  </div>
  <figure class="home-portrait">
    <div class="home-portrait__halo" aria-hidden="true"></div>
    <div class="home-portrait__frame"><img src="{{ base_path }}/images/myphoto.jpg" alt="Portrait of Houji Du" loading="eager" fetchpriority="high"></div>
    <figcaption>Structured ML · Tensor Learning · Scientific Computing</figcaption>
  </figure>
</section>

<nav class="home-module-nav" aria-label="Explore the site">
  <a class="home-module-card" href="{{ base_path }}/research/"><span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-flask"></i></span><span class="home-module-card__text"><small>Research</small><strong>Agenda & project map</strong></span><span class="home-module-card__arrow" aria-hidden="true">→</span></a>
  <a class="home-module-card" href="{{ base_path }}/publications/"><span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-book-open"></i></span><span class="home-module-card__text"><small>Papers</small><strong>Selected publications</strong></span><span class="home-module-card__arrow" aria-hidden="true">→</span></a>
  <a class="home-module-card" href="{{ base_path }}/experience/"><span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-briefcase"></i></span><span class="home-module-card__text"><small>Experience</small><strong>Research focus across roles</strong></span><span class="home-module-card__arrow" aria-hidden="true">→</span></a>
  <a class="home-module-card" href="{{ base_path }}/honors/"><span class="home-module-card__icon" aria-hidden="true"><i class="fas fa-trophy"></i></span><span class="home-module-card__text"><small>Honors</small><strong>Competitions & credentials</strong></span></a>
</nav>

<section class="home-section home-about" id="about" aria-labelledby="about-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-user"></i><i class="fas fa-graduation-cap"></i><i class="fas fa-university"></i><i class="fas fa-book-open"></i><i class="fas fa-lightbulb"></i></div>
  <div class="section-heading section-heading--split">
    <div><p class="section-kicker"><i class="fas fa-graduation-cap" aria-hidden="true"></i> About</p><h2 id="about-heading">{{ site.data.home.about.heading }}</h2></div>
    <div class="home-about__copy"><p>{{ site.data.home.about.body }}</p><p>{{ site.data.home.about.background }}</p></div>
  </div>
</section>

<section class="home-section" id="research" aria-labelledby="research-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-cubes"></i><i class="fas fa-microchip"></i><i class="fas fa-clock"></i><i class="fas fa-database"></i><i class="fas fa-code"></i></div>
  <div class="section-heading section-heading--split">
    <div><p class="section-kicker"><i class="fas fa-cubes" aria-hidden="true"></i> Research</p><h2 id="research-heading">Learning problems with structure already inside them.</h2></div>
    <div><p class="section-intro">My research spans structured representation learning, tensor and scientific ML, temporal decision modeling, and multimodal learning. I focus on models that use the geometry, continuity, and latent structure already present in the problem.</p><p class="section-intro-link"><a href="{{ base_path }}/research/">Research agenda & projects <span aria-hidden="true">→</span></a></p></div>
  </div>
  <div class="research-theme-grid">
    {% for theme in site.data.home.research_themes %}
    <article class="research-theme"><span class="research-theme__icon" aria-hidden="true"><i class="fas {{ theme.icon }}"></i></span><span class="research-theme__number">{{ theme.number }}</span><h3>{{ theme.title }}</h3><p>{{ theme.text }}</p></article>
    {% endfor %}
  </div>
  <div class="research-visual-band"><div class="research-visual-band__art research-visual-band__icon" aria-hidden="true"><i class="fas fa-flask"></i></div><div class="research-visual-band__copy"><p class="section-kicker"><i class="fas fa-flask" aria-hidden="true"></i> Research perspective</p><p class="research-visual-band__statement">Encode the structure that should stay stable; learn the variation that should remain flexible.</p><p>This perspective connects my work on constrained tensors, continuous representations, representative subspaces, and longitudinal state transitions.</p></div></div>
</section>

<section class="home-section" id="publications" aria-labelledby="publications-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-book-open"></i><i class="fas fa-file-alt"></i><i class="fas fa-link"></i><i class="fas fa-layer-group"></i><i class="fas fa-chart-line"></i></div>
  <div class="section-heading section-heading--split section-heading--align-end"><div><p class="section-kicker"><i class="fas fa-book-open" aria-hidden="true"></i> Selected publications</p><h2 id="publications-heading">Methods with a structural point of view.</h2></div><div class="section-heading__action"><a class="section-link" href="{{ base_path }}/publications/">Full publication page <span aria-hidden="true">→</span></a></div></div>
  <div class="publication-list publication-list--cards publication-list--home">{% for pub in site.data.home.selected_publications %}{% include publication-entry.html pub=pub %}{% endfor %}</div>
</section>

<section class="home-section" id="experience" aria-labelledby="experience-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-flask"></i><i class="fas fa-briefcase"></i><i class="fas fa-microchip"></i><i class="fas fa-database"></i><i class="fas fa-code-branch"></i></div>
  <div class="section-heading section-heading--split"><div><p class="section-kicker"><i class="fas fa-flask" aria-hidden="true"></i> Research experience</p><h2 id="experience-heading">Research focus across current roles.</h2></div><div><p class="section-intro">My work currently spans structured representation learning, scientific ML, and temporal decision modeling across several research settings. Each role expands the range of data, methods, and research questions I work with.</p><p class="section-intro-link"><a href="{{ base_path }}/experience/">Full research experience <span aria-hidden="true">→</span></a></p></div></div>
  <div class="experience-preview-grid">
    {% for item in site.data.home.experience %}<article class="experience-preview-card"><span class="experience-preview-card__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span><div class="experience-preview-card__meta"><span>{{ item.period }}</span><em>{{ item.emphasis }}</em></div><h3>{{ item.organization }}</h3><p class="experience-preview-card__role">{{ item.role }}</p><p>{{ item.text }}</p></article>{% endfor %}
  </div>
  <div class="page-link-grid page-link-grid--two"><a class="page-link-card" href="{{ base_path }}/experience/"><span class="page-link-card__icon" aria-hidden="true"><i class="fas fa-flask"></i></span><span>Research experience</span><strong>Current roles and technical focus</strong><span class="page-link-card__arrow" aria-hidden="true">→</span></a><a class="page-link-card" href="{{ base_path }}/teaching/"><span class="page-link-card__icon" aria-hidden="true"><i class="fas fa-chalkboard-teacher"></i></span><span>Teaching</span><strong>AI/ML, engineering design, and mathematical modeling</strong><span class="page-link-card__arrow" aria-hidden="true">→</span></a></div>
</section>

<section class="home-section" id="honors" aria-labelledby="honors-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-trophy"></i><i class="fas fa-medal"></i><i class="fas fa-certificate"></i><i class="fas fa-award"></i><i class="fas fa-star"></i></div>
  <div class="section-heading section-heading--split"><div><p class="section-kicker"><i class="fas fa-award" aria-hidden="true"></i> Honors & competition achievements</p><h2 id="honors-heading">Technical execution beyond the paper.</h2></div><div><p class="section-intro">My competition work spans multimodal AI systems and autonomous robotics, bringing machine-learning ideas into sensing, embedded execution, debugging, and system-level evaluation.</p><p class="section-intro-link"><a href="{{ base_path }}/honors/">Competition stories & credentials <span aria-hidden="true">→</span></a></p></div></div>
  <div class="award-grid award-grid--home">{% for item in site.data.home.featured_honors %}<article class="award-card"><div class="award-card__art award-card__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></div><div class="award-card__body"><p class="award-card__year">{{ item.year }}</p><h3>{{ item.title }}</h3><p class="award-card__detail">{{ item.detail }}</p><p>{{ item.why_it_matters }}</p></div></article>{% endfor %}</div>
</section>

<section class="home-section home-dual" id="education" aria-label="Education and credentials">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-graduation-cap"></i><i class="fas fa-university"></i><i class="fas fa-book-open"></i><i class="fas fa-cogs"></i><i class="fas fa-certificate"></i></div>
  <div class="home-dual__column"><div class="section-heading"><p class="section-kicker"><i class="fas fa-cogs" aria-hidden="true"></i> Technical formation</p><h2>Selective programs.</h2></div><div class="credential-mini-list">{% for item in site.data.home.programs %}<article class="credential-mini"><span class="credential-mini__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span><div><p>{{ item.period }}</p><h3>{{ item.title }}</h3><span>{{ item.organization }}</span></div></article>{% endfor %}</div><p class="section-intro-link"><a href="{{ base_path }}/honors/">View honors & programs <span aria-hidden="true">→</span></a></p></div>
  <div class="home-dual__column"><div class="section-heading"><p class="section-kicker"><i class="fas fa-graduation-cap" aria-hidden="true"></i> Education</p><h2>Academic path.</h2></div><div class="compact-list">{% for item in site.data.home.education %}<article class="compact-item compact-item--icon"><span class="compact-item__icon" aria-hidden="true"><i class="fas {{ item.icon }}"></i></span><span>{{ item.period }}</span><div><h3>{{ item.institution }}</h3><p>{{ item.degree }}</p><p class="compact-item__muted">{{ item.location }}</p></div></article>{% endfor %}</div></div>
</section>

<section class="home-section home-contact" id="contact" aria-labelledby="contact-heading">
  <div class="section-library-icons" aria-hidden="true"><i class="fas fa-envelope"></i><i class="fas fa-link"></i><i class="fas fa-file-alt"></i><i class="fas fa-comment-dots"></i></div><p class="section-kicker"><i class="fas fa-envelope" aria-hidden="true"></i> Contact</p><h2 id="contact-heading">Interested in structured learning problems?</h2><p>I welcome conversations around representation learning, tensor and scientific ML, multimodal learning, temporal modeling, and adjacent machine-learning problems.</p><div class="home-actions"><a class="home-button home-button--primary" href="mailto:{{ site.author.email }}"><i class="fas fa-envelope" aria-hidden="true"></i> {{ site.author.email }}</a><a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer"><i class="fab fa-github" aria-hidden="true"></i> GitHub</a><a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer"><i class="fab fa-linkedin-in" aria-hidden="true"></i> LinkedIn</a><a class="home-button" href="{{ base_path }}/cv/"><i class="fas fa-file-alt" aria-hidden="true"></i> CV</a></div></section>
