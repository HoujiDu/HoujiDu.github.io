(() => {
  const linkSelector = '.profile-keywords a[data-visual-topic], .research-direction[data-research-jump]';
  const controlSelector = '[data-research-filter], .research-project-card__keywords button';
  const keywordSelector = `${linkSelector}, ${controlSelector}`;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const recentBursts = new WeakMap();
  const motifs = new Map([
    ['representation', 'representation'],
    ['shared-subspaces', 'representation'],
    ['tensor', 'tensor'],
    ['low-rank', 'tensor'],
    ['irregular-data', 'tensor'],
    ['constraints', 'tensor'],
    ['temporal', 'temporal'],
    ['temporal-modeling', 'temporal'],
    ['sequence-compression', 'temporal'],
    ['neural-signals', 'temporal'],
    ['health-records', 'temporal']
  ]);
  const shapes = {
    representation: ['ring', 'dot', 'link', 'dot', 'ring', 'dot', 'link', 'dot'],
    tensor: ['grid', 'square', 'dot', 'square', 'grid', 'square', 'dot', 'square'],
    temporal: ['dash', 'dot', 'dash', 'ring', 'dash', 'dot', 'dash', 'dot']
  };
  let layer;

  function clearEffects() {
    layer?.remove();
    layer = null;
  }

  function burstFrom(element) {
    if (reducedMotion.matches || !element.isConnected || layer?.childElementCount >= 3) return;

    const keyword = element.dataset.visualTopic || element.dataset.researchFilter ||
      element.closest('[data-research-tag]')?.dataset.researchTag || element.hash?.slice(1);
    const motif = motifs.get(keyword);
    if (!motif) return;

    const now = performance.now();
    if (now - (recentBursts.get(element) ?? -Infinity) < 230) return;

    const label = element.querySelector('.research-direction__copy > strong') || element;
    const rect = label.getBoundingClientRect();
    if (!rect.width || !rect.height || rect.right <= 0 || rect.bottom <= 0 ||
        rect.left >= window.innerWidth || rect.top >= window.innerHeight) return;

    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'profile-keyword-effects';
      layer.setAttribute('aria-hidden', 'true');
      document.body.append(layer);
    }

    recentBursts.set(element, now);
    const burst = document.createElement('span');
    burst.className = 'profile-keyword-burst';
    burst.dataset.motif = motif;
    burst.style.left = `${rect.left + rect.width / 2}px`;
    burst.style.top = `${rect.top + rect.height / 2}px`;

    const pieces = shapes[motif];
    pieces.forEach((shape, index) => {
      const angle = 2 * Math.PI * (index + .4) / pieces.length;
      const horizontal = Math.cos(angle);
      const vertical = Math.sin(angle);
      const startX = horizontal * Math.min(rect.width / 2, 74);
      const startY = vertical * (rect.height / 2 + 3);
      const distance = 13 + (index % 3) * 4;
      const particle = document.createElement('span');
      particle.className = `profile-keyword-particle profile-keyword-particle--${shape}`;
      particle.style.setProperty('--from-x', `${Math.round(startX)}px`);
      particle.style.setProperty('--from-y', `${Math.round(startY)}px`);
      particle.style.setProperty('--to-x', `${Math.round(startX + horizontal * distance)}px`);
      particle.style.setProperty('--to-y', `${Math.round(startY + vertical * distance)}px`);
      particle.style.setProperty('--rotation', `${Math.round(angle * 180 / Math.PI)}deg`);
      particle.style.setProperty('--delay', `${(index % 4) * 12}ms`);
      burst.append(particle);
    });

    layer.append(burst);
    window.setTimeout(() => {
      burst.remove();
      if (layer?.childElementCount === 0) clearEffects();
    }, 550);
  }

  document.addEventListener('pointerover', event => {
    if (event.pointerType === 'touch') return;
    const keyword = event.target.closest?.(keywordSelector);
    if (!keyword || (event.relatedTarget instanceof Element && keyword.contains(event.relatedTarget))) return;
    // Let any pending scroll finish before placing particles in the viewport.
    window.requestAnimationFrame(() => burstFrom(keyword));
  });

  document.addEventListener('focusin', event => {
    const keyword = event.target.closest?.(keywordSelector);
    if (keyword?.matches(':focus-visible')) window.requestAnimationFrame(() => burstFrom(keyword));
  });

  document.addEventListener('click', event => {
    const control = event.target.closest?.(controlSelector);
    if (!control) return;

    // Project tags move focus and scroll to their matching filter.
    const tag = control.closest('[data-research-tag]');
    const destination = tag ? document.querySelector(`[data-research-filter="${CSS.escape(tag.dataset.researchTag)}"]`) : control;
    window.requestAnimationFrame(() => burstFrom(destination || control));
  });

  window.addEventListener('scroll', clearEffects, { passive: true });
  reducedMotion.addEventListener('change', clearEffects);
})();
