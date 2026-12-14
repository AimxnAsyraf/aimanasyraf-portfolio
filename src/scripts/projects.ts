// Project filter chips and the 3D tilt on project cards.

export function setupFilter(root: HTMLElement) {
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-filter]')];
  const cards = [...root.querySelectorAll<HTMLElement>('[data-category]')];
  const count = root.querySelector<HTMLElement>('[data-count]');

  const apply = (filter: string) => {
    for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.filter === filter));
    let shown = 0;
    for (const card of cards) {
      const match = filter === 'all' || card.dataset.category === filter;
      card.hidden = !match;
      if (match) shown++;
    }
    if (count) count.textContent = `${shown} ${shown === 1 ? 'project' : 'projects'}`;
  };

  for (const chip of chips) chip.addEventListener('click', () => apply(chip.dataset.filter!));

  // Links elsewhere on the page (the hero legend) can pick a filter.
  document.querySelectorAll<HTMLAnchorElement>('[data-filter-link]').forEach((link) =>
    link.addEventListener('click', () => apply(link.dataset.filterLink!)),
  );
}

export function setupTilt(cards: Iterable<HTMLElement>) {
  if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  for (const card of cards) {
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--ry', `${(x - 0.5) * 10}deg`);
      card.style.setProperty('--rx', `${(0.5 - y) * 8}deg`);
      card.style.setProperty('--mx', `${x * 100}%`);
      card.style.setProperty('--my', `${y * 100}%`);
      card.classList.add('tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilting');
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    });
  }
}
