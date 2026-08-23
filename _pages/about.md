---
layout: home
permalink: /
title: "Houji Du — Machine Learning Researcher"
description: "Houji Du is an M.S.E. Scientific Computing student at the University of Pennsylvania working on structured representation learning, healthcare AI, and biomedical data."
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

    <div class="hero-tag-list" aria-label="Research areas">
      {% for tag in site.data.home.hero.tags %}
      <span class="hero-tag">{{ tag }}</span>
      {% endfor %}
    </div>

    <div class="home-actions" aria-label="Primary links">
      <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">Email me</a>
      <a class="home-button" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="{{ base_path }}/cv/">CV</a>
    </div>

    <div class="hero-note">
      <p class="hero-note__title">{{ site.data.home.hero.note_title }}</p>
      <p>{{ site.data.home.hero.note_body }}</p>
    </div>
  </div>

  <figure class="home-portrait">
    <div class="home-portrait__halo" aria-hidden="true"></div>
    <div class="home-portrait__frame">
      <img src="{{ base_path }}/images/myphoto.jpg" alt="Portrait of Houji Du" loading="eager" fetchpriority="high">
    </div>
    <figcaption>Structured ML · Healthcare AI · Biomedical Intelligence</figcaption>
  </figure>
</section>

<section class="home-section home-about" id="about" aria-labelledby="about-heading">
  <div class="section-heading">
    <p class="section-kicker">About</p>
    <h2 id="about-heading">{{ site.data.home.about.heading }}</h2>
  </div>
  <div class="home-about__copy">
    <p>{{ site.data.home.about.body }}</p>
    <p>{{ site.data.home.about.background }}</p>
  </div>
</section>

<section class="home-section" id="research" aria-labelledby="research-heading">
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Research</p>
      <h2 id="research-heading">Questions I keep returning to.</h2>
    </div>
    <p class="section-intro">I am most interested in settings where the data already have structure—temporal, multilinear, relational, or physiological—and the learning problem becomes stronger when that structure is modeled explicitly.</p>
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

  <div class="subsection-heading">
    <p class="section-kicker">Selected research</p>
    <h2>One thread, different data regimes.</h2>
  </div>
  <div class="research-project-list">
    {% for project in site.data.home.research_projects %}
    <article class="research-project">
      <p class="research-project__label">{{ project.label }}</p>
      <h3>{{ project.title }}</h3>
      <p>{{ project.text }}</p>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section" id="publications" aria-labelledby="publications-heading">
  <div class="section-heading section-heading--split section-heading--align-end">
    <div>
      <p class="section-kicker">Selected publications</p>
      <h2 id="publications-heading">Work anchored by ideas, not just outputs.</h2>
    </div>
    <a class="section-link" href="{{ base_path }}/publications/">View all publications <span aria-hidden="true">→</span></a>
  </div>
  <div class="publication-list publication-list--cards">
    {% for pub in site.data.home.selected_publications %}
      {% include publication-entry.html pub=pub %}
    {% endfor %}
  </div>
</section>

<section class="home-section" id="news" aria-labelledby="news-heading">
  <div class="section-heading">
    <p class="section-kicker">News</p>
    <h2 id="news-heading">Recent updates.</h2>
  </div>
  <div class="news-list">
    {% for item in site.data.home.news %}
    <div class="news-item">
      <time>{{ item.date }}</time>
      <p>{{ item.text }}</p>
    </div>
    {% endfor %}
  </div>
</section>

<section class="home-section" id="experience" aria-labelledby="experience-heading">
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Experience</p>
      <h2 id="experience-heading">Research & teaching.</h2>
    </div>
    <p class="section-intro">A concise view of the environments where I have been learning, building, and contributing.</p>
  </div>
  <div class="timeline-list">
    {% for item in site.data.home.experience %}
    <article class="timeline-item">
      <div class="timeline-item__period">{{ item.period }}</div>
      <div class="timeline-item__main">
        <h3>{{ item.role }}</h3>
        <p class="timeline-item__org">{{ item.organization }}{% if item.location %}<span> · {{ item.location }}</span>{% endif %}</p>
        <p>{{ item.text }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section" id="honors" aria-labelledby="honors-heading">
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Honors</p>
      <h2 id="honors-heading">Selected recognition.</h2>
    </div>
    <p class="section-intro">Competition awards and scholarships that reflect both research-oriented and project-oriented work.</p>
  </div>

  <div class="award-grid">
    {% for item in site.data.home.featured_honors %}
    <article class="award-card">
      <div class="award-card__art">
        <img src="{{ base_path }}{{ item.image }}" alt="Visual card for {{ item.title }}" loading="lazy">
      </div>
      <div class="award-card__body">
        <p class="award-card__year">{{ item.year }}</p>
        <h3>{{ item.title }}</h3>
        <p class="award-card__detail">{{ item.detail }}</p>
        <p>{{ item.description }}</p>
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section home-dual" aria-label="Scholarships and education">
  <div class="home-dual__column">
    <div class="section-heading">
      <p class="section-kicker">Scholarships</p>
      <h2>Academic distinctions.</h2>
    </div>
    <div class="compact-list">
      {% for item in site.data.home.honors %}
      <article class="compact-item">
        <span>{{ item.year }}</span>
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.detail }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>

  <div class="home-dual__column" id="education">
    <div class="section-heading">
      <p class="section-kicker">Education</p>
      <h2>Academic path.</h2>
    </div>
    <div class="compact-list">
      {% for item in site.data.home.education %}
      <article class="compact-item">
        <span>{{ item.period }}</span>
        <div>
          <h3>{{ item.institution }}</h3>
          <p>{{ item.degree }}</p>
          <p class="compact-item__muted">{{ item.location }}</p>
        </div>
      </article>
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section home-contact" id="contact" aria-labelledby="contact-heading">
  <p class="section-kicker">Contact</p>
  <h2 id="contact-heading">Interested in related problems?</h2>
  <p>I am always glad to hear from researchers and practitioners working on structured machine learning, healthcare AI, biomedical signals, and adjacent problems.</p>
  <div class="home-actions">
    <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a class="home-button" href="{{ site.author.googlescholar }}" target="_blank" rel="noopener noreferrer">Google Scholar <span aria-hidden="true">↗</span></a>
    <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
  </div>
</section>
