// NusaStats — application shell: hash routing between the six sections,
// per-view wiring, and deterministic ?shot= staging used to take the
// entry's screenshots (each shot mode fixes the route, the selected
// province and the comparison pair, then signals readiness).

import { renderOverview } from './views-overview.js';
import { renderEconomy, ECONOMY_CHARTS } from './views-economy.js';
import { renderPopulation } from './views-population.js';
import { renderProvinces, wireProvinces, setProvinceState } from './views-provinces.js';
import { renderTopics, renderSources } from './views-more.js';

const ROUTES = {
  overview: { render: renderOverview, wire: null },
  economy: { render: renderEconomy, wire: wireEconomy },
  population: { render: renderPopulation, wire: null },
  provinces: { render: renderProvinces, wire: wireProvinces },
  topics: { render: renderTopics, wire: null },
  sources: { render: renderSources, wire: null },
};

const app = document.getElementById('app');

function wireEconomy(root) {
  root.querySelectorAll('.tab[data-chart]').forEach((tab) => {
    tab.addEventListener('click', () => {
      root.querySelectorAll('.tab[data-chart]').forEach((t) => t.classList.toggle('active', t === tab));
      root.querySelector('#economy-chart').innerHTML = ECONOMY_CHARTS[tab.dataset.chart]();
    });
  });
}

function currentRoute() {
  const raw = (location.hash || '#/overview').replace(/^#\//, '');
  return ROUTES[raw] ? raw : 'overview';
}

function show(route) {
  const view = ROUTES[route];
  app.innerHTML = view.render();
  if (view.wire) view.wire(app);
  document.querySelectorAll('.mast-nav a').forEach((a) => {
    a.classList.toggle('active', a.dataset.route === route);
  });
  if (!new URLSearchParams(location.search).has('shot')) window.scrollTo(0, 0);
}

function applyShotMode() {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return null;
  document.body.classList.add('shot-mode');
  document.documentElement.style.scrollBehavior = 'auto';
  if (shot === 'provinces') {
    setProvinceState({ selectedId: 'jabar', sortKey: 'pop2025' });
    return 'provinces';
  }
  if (shot === 'compare') {
    setProvinceState({ selectedId: 'jakarta', compareA: 'jakarta', compareB: 'papeg' });
    return 'provinces';
  }
  if (shot === 'economy') return 'economy';
  return 'overview';
}

const shotRoute = applyShotMode();
if (shotRoute) {
  show(shotRoute);
  if (shotRoute === 'provinces' && new URLSearchParams(location.search).get('shot') === 'compare') {
    document.getElementById('compare-panel')?.scrollIntoView({ block: 'start' });
    window.scrollBy(0, 170);
  }
  document.body.dataset.ready = '1';
} else {
  show(currentRoute());
  window.addEventListener('hashchange', () => show(currentRoute()));
}
