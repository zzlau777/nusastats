// NusaStats — Topics (the stories behind the headline numbers) and
// Sources (every release behind the site, with method notes).

import { SOURCES, METHOD_NOTES } from './data-sources.js';
import { esc } from './format.js';

const TOPICS = [
  {
    kicker: 'Topic · Cost of living',
    title: 'The February 2026 price spike, and the calm after',
    body: `Headline inflation ended 2025 at 2.92% (December, year on year) with an annual average of just
    1.9% — then jumped to 4.8% in February 2026 on food prices before easing through 2.9% in July to
    3.2% in October. The anatomy of December 2025 explains the pattern: volatile food ran at 6.21%,
    core inflation at 2.38% and administered prices at 1.93%. Food, not fuel or demand, is what moves
    Indonesian inflation — bird’s-eye chillies, chicken and shallots led the December rise.`,
    source: 'Table ID-04 · BPS CPI releases; Bank Indonesia, 5 Jan 2026',
  },
  {
    kicker: 'Topic · Work',
    title: 'Low unemployment, informal work',
    body: `An open unemployment rate of 4.76% (February 2025) looks like a tight labour market. Underneath:
    59.40% of the 145.77 million employed work informally, 25.81% work part-time and 8.00% are
    underemployed. Young people carry the risk — unemployment at ages 15–24 was 16.2%, and by education
    the highest rate belongs not to the least schooled but to vocational (SMK) graduates, at 8.0%.`,
    source: 'Table ID-09 · BPS Sakernas, February 2025',
  },
  {
    kicker: 'Topic · The east–west gap',
    title: 'One country, a nineteen-fold output gap',
    body: `Jakarta’s GRDP per capita of IDR 367.7 million is 19.2 times Highland Papua’s IDR 19.1 million,
    and its HDI of 85.05 stands 30.1 points above Highland Papua’s 54.91. Poverty follows the same map:
    30.03% in Highland Papua and 28.90% in Central Papua against 3.72% in Bali. Yet output per resident
    flatters resource provinces — Central Papua ranks 8th on GRDP per capita while 28.90% of its people
    are poor, because mine output is divided by a small population.`,
    source: 'Tables ID-07/14/15 · BPS HDI 2025; GRDP by Province; Poverty Profile Mar 2025',
  },
  {
    kicker: 'Topic · Demography',
    title: 'The dividend window is open — and dated',
    body: `SUPAS 2025 puts the working-age share near 69% and fertility at 2.13, just above replacement.
    The 60+ share has risen from 7.59% (2010) to 11.97% (2025). Indonesia’s planners call the years to
    about 2035 the demographic dividend: a large working population supporting few dependants. The
    same survey shows why the window matters — the ageing turn has already begun.`,
    source: 'Table ID-06 · BPS SUPAS 2025',
  },
  {
    kicker: 'Topic · Trade',
    title: 'A surplus built on commodities, a deficit in oil',
    body: `The 2025 surplus of US$41.05 billion splits in two: non-oil trade surplus of US$60.75 billion
    against an oil &amp; gas deficit of US$19.70 billion. Coal and palm oil anchor exports; nickel
    products are the growth story — North Maluku’s GRDP per capita jumped 36% in a year on smelter
    output. The biggest bilateral surplus is with the United States (US$18.11 billion), a number now
    watched closely in tariff negotiations.`,
    source: 'Table ID-05 · BPS trade release, 2 Feb 2026',
  },
];

export function renderTopics() {
  return `
  <section class="page-head">
    <p class="kicker">Section · Topics</p>
    <h2>Reading the numbers</h2>
    <p class="lede-text">Five short briefings that connect the tables: what moves prices, why low
    unemployment coexists with informal work, and how wide the gap between west and east really is.</p>
  </section>
  <div class="topic-list">
    ${TOPICS.map((t) => `
    <article class="panel topic">
      <p class="kicker">${t.kicker}</p>
      <h3>${t.title}</h3>
      <p>${t.body}</p>
      <p class="source-line">${t.source}</p>
    </article>`).join('')}
  </div>`;
}

export function renderSources() {
  return `
  <section class="page-head">
    <p class="kicker">Section · Sources &amp; method</p>
    <h2>Every figure, traced to its release</h2>
    <p class="lede-text">NusaStats republishes official statistics only. Below is the BPS release behind
    each table on the site, followed by the method notes that matter when comparing figures.</p>
  </section>
  <div class="topic-list">
    ${SOURCES.map((s) => `
    <article class="panel source-item">
      <h3>${esc(s.title)}</h3>
      <p class="source-meta">${esc(s.publisher)} — ${esc(s.release)}</p>
      <p><strong>Used for:</strong> ${esc(s.usedFor)}</p>
    </article>`).join('')}
    <article class="panel">
      <h3>Method notes</h3>
      <ul class="notes">
        ${METHOD_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}
      </ul>
    </article>
  </div>`;
}
