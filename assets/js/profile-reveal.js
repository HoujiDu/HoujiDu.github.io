(function () {
  'use strict';

  // Fades cards in as they scroll into view. Content stays visible without JS or with reduced motion.
  const page = document.querySelector('.profile-home, .profile-publications, .profile-inner');
  if (!page || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const selector = [
    '.profile-news__list > li',
    '.profile-paper',
    '.method-tile',
    '.profile-topic-panel',
    '.profile-timeline > article',
    '.profile-award-card',
    '.profile-honor-badges > li',
    '.profile-inner-card',
    '.profile-inner-list > article',
    '.profile-distinction-panel'
  ].join(',');

  const targets = [];
  for (const el of page.querySelectorAll(selector)) {
    // Anything already on screen at load stays put, so nothing flickers.
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) continue;
    const siblings = Array.prototype.filter.call(el.parentElement.children, (n) => n.matches(selector));
    el.style.setProperty('--reveal-i', String(siblings.indexOf(el) % 4));
    el.setAttribute('data-reveal', '');
    targets.push(el);
  }
  if (!targets.length) return;
  document.documentElement.classList.add('profile-reveal-ready');

  const observer = new window.IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target;
      observer.unobserve(el);
      el.classList.add('is-revealed');
      window.setTimeout(() => el.classList.add('is-settled'), 1100);
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  for (const el of targets) observer.observe(el);
}());
