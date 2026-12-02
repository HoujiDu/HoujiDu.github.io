(function () {
  'use strict';

  const papers = JSON.parse(document.getElementById('paper-data').textContent);
  const cards = Array.from(document.querySelectorAll('.profile-paper'));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const filters = document.querySelector('.paper-filters');
  filters.hidden = false;
  filters.addEventListener('click', function (event) {
    const button = event.target.closest('[data-year-filter]');
    if (!button) return;
    const year = button.dataset.yearFilter;
    filters.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    for (const card of cards) {
      const visible = year === 'all' || card.dataset.year === year;
      if (visible && card.hidden && !reduced.matches) {
        card.classList.add('paper-arriving');
        card.addEventListener('animationend', () => card.classList.remove('paper-arriving'), { once: true });
      }
      card.hidden = !visible;
      if (visible) count++;
    }
    filters.querySelector('.paper-count').textContent = count + (count === 1 ? ' paper' : ' papers');
  });

  const rail = document.querySelector('.method-rail');
  const controls = document.querySelector('.rail-controls');
  const arrows = controls.querySelectorAll('button');
  function updateRail() {
    const remaining = rail.scrollWidth - rail.clientWidth;
    controls.hidden = remaining < 2;
    arrows[0].disabled = rail.scrollLeft <= 2;
    arrows[1].disabled = rail.scrollLeft >= remaining - 2;
  }
  controls.addEventListener('click', function (event) {
    const button = event.target.closest('[data-shift]');
    if (!button) return;
    const pitch = rail.children[1].offsetLeft - rail.children[0].offsetLeft;
    rail.scrollBy({ left: Number(button.dataset.shift) * pitch * Math.max(1, Math.floor(rail.clientWidth / pitch)), behavior: reduced.matches ? 'instant' : 'smooth' });
  });
  rail.addEventListener('scroll', updateRail, { passive: true });
  window.addEventListener('resize', updateRail);
  updateRail();

  const viewer = document.getElementById('profile-figure-viewer');
  if (!viewer || typeof viewer.showModal !== 'function') return;
  const stage = viewer.querySelector('.viewer-stage');
  const image = stage.querySelector('img');
  const caption = viewer.querySelector('figcaption');
  const thumbs = viewer.querySelector('.viewer-thumbs');
  const navigation = viewer.querySelector('.viewer-navigation');
  const full = viewer.querySelector('.viewer-full');
  let plates = [];
  let index = 0;
  let opener;
  document.querySelectorAll('.paper-actions button').forEach(button => button.hidden = false);

  function selectPlate(position) {
    index = (position + plates.length) % plates.length;
    const plate = plates[index];
    image.alt = plate.caption;
    image.src = plate.image;
    full.href = plate.image;
    stage.toggleAttribute('data-cover', index === 0);
    caption.textContent = plate.caption;
    Array.from(thumbs.children).forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
  }
  document.addEventListener('click', function (event) {
    const control = event.target.closest('[data-plate]');
    if (!control || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const paper = papers.find(item => item.id === control.closest('[data-paper]').dataset.paper);
    if (!paper) return;
    event.preventDefault();
    opener = control;
    const card = document.getElementById('paper-' + paper.id);
    plates = [{ label: 'Cover illustration', caption: paper.cover_alt, image: card.querySelector('.paper-cover').href }];
    document.querySelectorAll('.method-tile[data-paper="' + paper.id + '"]').forEach(tile => {
      const i = Number(tile.dataset.plate);
      plates[i] = Object.assign({}, paper.figures[i - 1], { image: tile.href });
    });
    viewer.querySelector('[data-viewer-meta]').textContent = paper.venue_short + ' · ' + paper.topic;
    viewer.querySelector('h2').textContent = paper.title;
    viewer.querySelector('.viewer-summary').textContent = paper.summary;
    thumbs.replaceChildren();
    plates.forEach((plate, i) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = plate.label;
      button.addEventListener('click', () => selectPlate(i));
      thumbs.appendChild(button);
    });
    thumbs.hidden = navigation.hidden = plates.length <= 1;
    selectPlate(Number(control.dataset.plate));
    viewer.showModal();
  });
  navigation.addEventListener('click', function (event) {
    const button = event.target.closest('[data-step]');
    if (button) selectPlate(index + Number(button.dataset.step));
  });
  viewer.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      selectPlate(index + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let touchOrigin;
  stage.addEventListener('touchstart', event => {
    touchOrigin = event.touches.length === 1 ? [event.touches[0].clientX,event.touches[0].clientY] : null;
  }, { passive: true });
  stage.addEventListener('touchend', event => {
    if (!touchOrigin) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touchOrigin[0];
    const dy = point.clientY - touchOrigin[1];
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) selectPlate(index + (dx < 0 ? 1 : -1));
    touchOrigin = null;
  }, { passive: true });
  stage.addEventListener('touchcancel', () => { touchOrigin = null; });
  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) viewer.close();
  });
  viewer.addEventListener('close', () => { if (opener) opener.focus({ preventScroll: true }); });
}());
