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
  <div class="hero-academic-motif" aria-hidden="true">
    <img src="{{ base_path }}/images/visuals/academic-motif.svg" alt="">
  </div>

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
      <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">Email</a>
      <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
      <a class="home-button" href="{{ base_path }}/publications/">Publications</a>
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
    <figcaption>Structured ML · Tensor Learning · Scientific Computing</figcaption>
  </figure>
</section>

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
    <p class="section-intro">My research is organized around a computational question: when the data have geometry, temporal continuity, or multilinear organization, how can a model use that structure without hard-coding away the flexibility needed to learn?</p>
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
    <div class="research-visual-band__art" aria-hidden="true">
      <img src="{{ base_path }}/images/visuals/tensor-grid.svg" alt="">
    </div>
    <div class="research-visual-band__copy">
      <p class="section-kicker">A recurring idea</p>
      <p class="research-visual-band__statement">Store global structure in a compact representation; let local variation happen where the problem actually varies.</p>
      <p>This principle connects my work on constrained tensors, continuous coordinate-based representations, minimal representative subsets, and longitudinal state transitions.</p>
    </div>
  </div>

  <div class="subsection-heading">
    <p class="section-kicker">Current directions</p>
    <h2>One research thread, several data regimes.</h2>
  </div>
  <div class="research-project-list">
    {% for project in site.data.home.research_projects %}
    <article class="research-project">
      <div>
        <p class="research-project__label">{{ project.label }}</p>
        {% if project.status %}<span class="status-chip">{{ project.status }}</span>{% endif %}
      </div>
      <h3>{{ project.title }}</h3>
      <p>{{ project.text }}</p>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section section-with-mark" id="publications" aria-labelledby="publications-heading">
  <span class="section-margin-mark" aria-hidden="true">03 / PAPERS</span>
  <div class="section-heading section-heading--split section-heading--align-end">
    <div>
      <p class="section-kicker">Selected publications</p>
      <h2 id="publications-heading">Papers framed by their main ideas.</h2>
    </div>
    <a class="section-link" href="{{ base_path }}/publications/">View publication record <span aria-hidden="true">→</span></a>
  </div>
  <div class="publication-list publication-list--cards">
    {% for pub in site.data.home.selected_publications %}
      {% include publication-entry.html pub=pub %}
    {% endfor %}
  </div>
</section>

<section class="home-section section-with-mark" id="news" aria-labelledby="news-heading">
  <span class="section-margin-mark" aria-hidden="true">04 / UPDATES</span>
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

<section class="home-section section-with-mark" id="experience" aria-labelledby="experience-heading">
  <span class="section-margin-mark" aria-hidden="true">05 / EXPERIENCE</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Research experience</p>
      <h2 id="experience-heading">Research across ML, computation, and high-dimensional data.</h2>
    </div>
    <p class="section-intro">The environments differ, but the recurring problems are similar: learn compact structure, represent uncertainty and heterogeneity, and make models behave sensibly when observations are sparse or irregular.</p>
  </div>
  <div class="timeline-list timeline-list--research">
    {% for item in site.data.home.experience %}
    <article class="timeline-item">
      <div class="timeline-item__period">{{ item.period }}</div>
      <div class="timeline-item__main">
        {% if item.emphasis %}<p class="timeline-item__emphasis">{{ item.emphasis }}</p>{% endif %}
        <h3>{{ item.role }}</h3>
        <p class="timeline-item__org">{{ item.organization }}{% if item.location %}<span> · {{ item.location }}</span>{% endif %}</p>
        <p>{{ item.text }}</p>
        {% if item.source_url %}<p class="timeline-item__source"><a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a></p>{% endif %}
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section section-with-mark" id="teaching" aria-labelledby="teaching-heading">
  <span class="section-margin-mark" aria-hidden="true">06 / TEACHING</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Teaching & mentorship</p>
      <h2 id="teaching-heading">From ML labs to mathematical modeling.</h2>
    </div>
    <p class="section-intro">My teaching experience spans machine learning laboratories, team engineering projects, and dynamics/control problem solving—usually with an emphasis on turning abstract methods into reproducible technical work.</p>
  </div>
  <div class="teaching-grid">
    {% for item in site.data.home.teaching %}
    <article class="teaching-card">
      <div class="teaching-card__meta">
        <span>{{ item.period }}</span>
        {% if item.tag %}<span class="status-chip">{{ item.tag }}</span>{% endif %}
      </div>
      <h3>{{ item.role }}</h3>
      <p class="teaching-card__org">{{ item.organization }}</p>
      <p>{{ item.text }}</p>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section section-with-mark" id="honors" aria-labelledby="honors-heading">
  <span class="section-margin-mark" aria-hidden="true">07 / RECOGNITION</span>
  <div class="section-heading section-heading--split">
    <div>
      <p class="section-kicker">Honors & programs</p>
      <h2 id="honors-heading">Selected recognition and technical training.</h2>
    </div>
    <p class="section-intro">I keep the strongest technical and research-adjacent recognition here, with official sources linked whenever a public record is available.</p>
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
        <div class="source-links">
          {% if item.source_url %}<a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label | default: "Official source" }} <span aria-hidden="true">↗</span></a>{% endif %}
          {% if item.secondary_url %}<a href="{{ item.secondary_url }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label | default: "Report" }} <span aria-hidden="true">↗</span></a>{% endif %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>

  <div class="subsection-heading subsection-heading--compact">
    <p class="section-kicker">Selective training</p>
    <h2>Robotics honors & engineering formation.</h2>
  </div>
  <div class="program-grid">
    {% for item in site.data.home.programs %}
    <article class="program-card">
      <div class="program-card__art"><img src="{{ base_path }}{{ item.image }}" alt="Illustration for {{ item.title }}" loading="lazy"></div>
      <div class="program-card__body">
        <p class="program-card__period">{{ item.period }}</p>
        <h3>{{ item.title }}</h3>
        <p class="program-card__org">{{ item.organization }}</p>
        <p>{{ item.description }}</p>
        <div class="source-links">
          {% if item.source_url %}<a href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a>{% endif %}
          {% if item.secondary_url %}<a href="{{ item.secondary_url }}" target="_blank" rel="noopener noreferrer">{{ item.secondary_label }} ↗</a>{% endif %}
          {% if item.context_url %}<a href="{{ item.context_url }}" target="_blank" rel="noopener noreferrer">{{ item.context_label }} ↗</a>{% endif %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
</section>

<section class="home-section home-dual section-with-mark" aria-label="Academic distinctions and education">
  <span class="section-margin-mark" aria-hidden="true">08 / ACADEMIC PATH</span>
  <div class="home-dual__column">
    <div class="section-heading">
      <p class="section-kicker">Scholarships & distinctions</p>
      <h2>Academic recognition.</h2>
      {% if site.data.home.scholarship_framework %}<p class="section-source"><a href="{{ site.data.home.scholarship_framework.url }}" target="_blank" rel="noopener noreferrer">{{ site.data.home.scholarship_framework.label }} ↗</a></p>{% endif %}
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
      {% for item in site.data.home.additional_recognition %}
      <article class="compact-item">
        <span>{{ item.year }}</span>
        <div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.detail }} · <a class="inline-source" href="{{ item.source_url }}" target="_blank" rel="noopener noreferrer">{{ item.source_label }} ↗</a></p>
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
    <div class="foundation-panel">
      <p class="section-kicker">Selected foundations</p>
      {% for item in site.data.home.foundations %}
      <div class="foundation-row"><span>{{ item.label }}</span><strong>{{ item.value }}</strong></div>
      {% endfor %}
    </div>
  </div>
</section>

<section class="home-section home-contact" id="contact" aria-labelledby="contact-heading">
  <p class="section-kicker">Contact</p>
  <h2 id="contact-heading">Interested in structured learning problems?</h2>
  <p>I am interested in conversations around structured representation learning, tensor and scientific ML, multimodal learning, temporal modeling, and adjacent machine-learning problems.</p>
  <div class="home-actions">
    <a class="home-button home-button--primary" href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a class="home-button" href="https://github.com/{{ site.author.github }}" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>
    <a class="home-button" href="https://www.linkedin.com/in/houji-du" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
    <a class="home-button" href="{{ base_path }}/cv/">CV</a>
  </div>
</section>
