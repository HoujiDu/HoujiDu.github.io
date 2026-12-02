(function () {
  'use strict';

  const page = document.querySelector('.profile-home, .profile-publications, .profile-inner');
  if (!page || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const progress = document.createElement('div');
  progress.className = 'profile-reading-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  let framePending = false;

  function updateProgress() {
    framePending = false;
    const { scrollHeight, clientHeight, style } = document.documentElement;
    const distance = scrollHeight - clientHeight;
    const position = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0;
    style.setProperty('--profile-scroll-progress', position);
  }

  function queueProgressUpdate() {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(updateProgress);
  }

  window.addEventListener('scroll', queueProgressUpdate, { passive: true });
  window.addEventListener('resize', queueProgressUpdate);
  window.addEventListener('pageshow', queueProgressUpdate);
  if ('ResizeObserver' in window) {
    const layoutObserver = new window.ResizeObserver(queueProgressUpdate);
    layoutObserver.observe(page);
  }
  updateProgress();

  if (!('IntersectionObserver' in window)) return;
  const headings = page.querySelectorAll('.profile-section .profile-section__heading');
  const headingObserver = new window.IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('profile-heading-in-view');
      observer.unobserve(entry.target);
    }
  });

  for (const heading of headings) {
    if (heading.getBoundingClientRect().top >= window.innerHeight) headingObserver.observe(heading);
  }
}());
