(() => {
  const page = document.querySelector('[data-research]');
  if (!page) return;

  const panel = page.querySelector('[data-research-keywords-panel]');
  const filters = new Map(Array.from(panel.querySelectorAll('[data-research-filter]'), button => [
    button.dataset.researchFilter, button
  ]));
  const count = panel.querySelector('[data-research-count]');
  const groups = [...page.querySelectorAll('[data-research-group]')].map(group => ({
    element: group,
    projects: [...group.querySelectorAll('[data-research-project]')].map(project => ({
      element: project,
      keywords: project.dataset.researchKeywords.split(' ')
    }))
  }));
  let activeKeyword;

  function filterProjects(keyword) {
    if (activeKeyword === keyword) return;
    activeKeyword = keyword;

    let total = 0;
    groups.forEach(({ element, projects }) => {
      let shown = 0;
      projects.forEach(project => {
        const matches = keyword === 'all' || project.keywords.includes(keyword);
        project.element.hidden = !matches;
        if (matches) shown += 1;
      });
      element.hidden = shown === 0;
      total += shown;
    });

    filters.forEach((button, buttonKeyword) => {
      button.setAttribute('aria-pressed', String(buttonKeyword === keyword));
    });
    count.textContent = `${total} ${total === 1 ? 'project' : 'projects'}`;
  }

  filters.forEach((button, keyword) => {
    button.addEventListener('click', () => filterProjects(keyword));
  });
  page.querySelectorAll('[data-research-tag]').forEach(tag => {
    const keyword = tag.dataset.researchTag;
    const filter = filters.get(keyword);
    if (!filter) return;

    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = tag.textContent;
    button.setAttribute('aria-label', `Filter projects by ${button.textContent}`);
    button.addEventListener('click', () => {
      filterProjects(keyword);
      filter.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'start', behavior: 'instant' });
    });
    tag.replaceChildren(button);
  });
  page.querySelectorAll('[data-research-jump]').forEach(link => {
    link.addEventListener('click', event => {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        // Keep the native fragment jump and skip the theme's second scroll animation.
        event.stopImmediatePropagation();
        filterProjects('all');
      }
    }, { capture: true });
  });
  window.addEventListener('hashchange', () => {
    if (activeKeyword === 'all') return;
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && page.contains(target) && target.closest('[data-research-group]')) {
      filterProjects('all');
      target.scrollIntoView({ behavior: 'instant' });
    }
  });

  filterProjects('all');
  panel.hidden = false;
})();
