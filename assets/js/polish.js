(function () {
  'use strict';

  function init() {
    var nodes = document.querySelectorAll([
      '.home-module-card',
      '.home-section > .section-heading',
      '.research-theme',
      '.publication-entry--card',
      '.preview-row',
      '.award-card',
      '.credential-mini',
      '.academic-page-hero',
      '.experience-entry',
      '.teaching-card',
      '.award-story',
      '.credential-card',
      '.page-link-card'
    ].join(','));

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }

    nodes.forEach(function (node) { node.classList.add('polish-reveal'); });

    var observer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    nodes.forEach(function (node) { observer.observe(node); });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}());
