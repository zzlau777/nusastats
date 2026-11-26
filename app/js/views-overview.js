// NusaStats — Overview ("front page"): the eight headline indicators with
// sparklines, the lead stories, and a first look at the provincial spread.

import { HEADLINES, GDP_GROWTH_PCT, YEARS_2015_2025 } from './data-national.js';
import { PROVINCES } from './data-provinces.js';
import { sparkline, lineChart, hbarChart, CHART_COLORS } from './charts.js';
import { fmtPct } from './format.js';

function kpiCard(h) {
  return `<article class="kpi">
    <div class="kpi-label">${h.label}</div>
    <div class="kpi-value">${h.value}</div>
    <div class="kpi-sub">${h.sub}</div>
    <div class="kpi-spark">${sparkline(h.series)}</div>
    <div class="kpi-note">${h.note}</div>
  </article>`;
}

export function renderOverview() {
  const topOutput = [...PROVINCES].sort((a, b) => b.grdpPc2025 - a.grdpPc2025).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.grdpPc2025 }));
  const poorest = [...PROVINCES].sort((a, b) => b.poverty - a.poverty).slice(0, 5)
    .map((p) => ({ label: p.name, value: p.poverty, color: CHART_COLORS.ACCENT }));

  return `
  <section class="lede">
    <p class="kicker">The republic in figures · Updated with BPS releases to November 2026</p>
    <h2>284 million people, one statistical record.</h2>
    <p class="lede-text">NusaStats gathers the official numbers of Indonesia — every figure published by
    BPS, Statistics Indonesia, each with its release and year — into one readable almanac: the economy,
    the people, and all 38 provinces, from Jakarta’s IDR 367.7 million of output per resident to
    Highland Papua’s IDR 19.1 million.</p>
  </section>

  <section class="kpi-grid" aria-label="Headline indicators">
    ${HEADLINES.map(kpiCard).join('')}
  </section>

  <section class="story-grid">
    <article class="story story-main">
      <p class="kicker">Lead story · The economy</p>
      <h3>Growth held at 5.11% in 2025 — and quickened into 2026</h3>
      ${lineChart({ labels: YEARS_2015_2025, values: GDP_GROWTH_PCT, unit: '%', color: CHART_COLORS.ACCENT })}
      <p>Indonesia has grown between 4.9% and 5.3% every year since 2015 except the pandemic contraction
      of 2020 (−2.07%). The 2025 expansion beat 2024’s 5.03%, and the first quarter of 2026 printed
      5.61% year on year — the fastest since 2022. <a href="#/economy">Read the economy pages →</a></p>
      <p class="source-line">Table ID-01 · BPS OSN No. 18/02/Th. XXIX (5 Feb 2026)</p>
    </article>

    <article class="story">
      <p class="kicker">Output per resident, 2025</p>
      <h3>Where output concentrates</h3>
      ${hbarChart({ rows: topOutput, format: (v) => 'IDR ' + v.toFixed(0) + ' M', benchmark: 83.7 })}
      <p>Capital and resource provinces top the table. GRDP per capita is output per resident,
      not income — see the method note on the Sources page.</p>
      <p class="source-line">Table ID-14 · BPS GRDP by Province 2021–2025, Table 3</p>
    </article>

    <article class="story">
      <p class="kicker">Poverty rate, March 2025</p>
      <h3>Where poverty runs deepest</h3>
      ${hbarChart({ rows: poorest, format: (v) => fmtPct(v, 1), benchmark: 8.47 })}
      <p>The national rate fell to 8.47% in March 2025 and 8.07% by March 2026 — but the five
      highest provinces, all in the east, sit between 19% and 30%.</p>
      <p class="source-line">Table ID-15 · BPS OSN No. 63/07/Th. XXVIII, Table 8</p>
    </article>

    <article class="story story-wide">
      <p class="kicker">Start exploring</p>
      <h3>Three ways in</h3>
      <div class="ways">
        <a class="way" href="#/economy"><strong>Economy</strong><span>GDP, growth, prices, trade and the sectors of 2025 — with the full 2015–2025 record.</span></a>
        <a class="way" href="#/population"><strong>Population</strong><span>284.4 million people: the SUPAS 2025 count, an ageing turn, and a development index at 76.59.</span></a>
        <a class="way" href="#/provinces"><strong>Provinces</strong><span>All 38 provinces searchable and sortable — plus a two-province comparison tool.</span></a>
      </div>
    </article>
  </section>`;
}
