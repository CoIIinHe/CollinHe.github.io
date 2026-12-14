// Portfolio V6 — plain JavaScript; no libraries or build step.
(() => {
  'use strict';
  const site = document.querySelector('.site');
  const theme = document.querySelector('.theme');
  const menu = document.querySelector('.mobile-toggle');
  const nav = document.querySelector('header nav');
  function setTheme(dark) {
    site.classList.toggle('dark', dark);
    theme.textContent = dark ? '☀' : '◐';
    theme.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
  }
  let dark = false;
  try { dark = localStorage.getItem('collin-theme') === 'dark'; } catch (_) {}
  setTheme(dark); theme.hidden = false;
  theme.addEventListener('click', () => {
    dark = !dark; setTheme(dark);
    try { localStorage.setItem('collin-theme', dark ? 'dark' : 'light'); } catch (_) {}
  });
  site.classList.add('js-ready'); menu.hidden = false;
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', String(open)); menu.textContent = open ? 'Close' : 'Menu'; };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  const filterbar = document.querySelector('.filterbar');
  if (filterbar) {
    filterbar.hidden = false;
    const buttons = [...filterbar.querySelectorAll('[data-filter]')];
    const cards = [...document.querySelectorAll('.card[data-category]')];
    buttons.forEach(button => button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      let count = 0;
      cards.forEach(card => { const show = filter === 'all' || card.dataset.category.split(' ').includes(filter); card.hidden = !show; if (show) count++; });
      filterbar.querySelector('.count').textContent = `${count} ${count === 1 ? 'project' : 'projects'}`;
    }));
    const allowed = new Set([...document.querySelectorAll('.card-image')].map(a => a.getAttribute('href')));
    function legacyLink() { if (location.hash.startsWith('#case/')) { const dest = 'case-' + location.hash.slice(6) + '.html'; if (allowed.has(dest)) location.replace(dest); } }
    legacyLink(); window.addEventListener('hashchange', legacyLink);
  }
  document.querySelectorAll('.chart-panel').forEach(panel => {
    const views = [...panel.querySelectorAll('.chart-view')];
    const select = panel.querySelector('select');
    const show = i => { views.forEach((v,j) => { v.hidden = i !== j; }); };
    if (select) { select.closest('label').hidden = false; show(Number(select.value)); select.addEventListener('change', () => show(Number(select.value))); }
    views.forEach(view => {
      const bars = [...view.querySelectorAll('[data-value]')];
      const readout = view.querySelector('.chart-readout');
      bars.forEach(bar => {
        const inspect = () => { bars.forEach(b => b.classList.toggle('selected', b === bar)); readout.textContent = bar.dataset.value; };
        ['click', 'focus', 'mouseenter'].forEach(event => bar.addEventListener(event, inspect));
      });
    });
  });
})();
