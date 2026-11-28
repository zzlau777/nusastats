// NusaStats — Economy: GDP with switchable chart tabs, sector structure,
// prices and external trade. This module is lazy-loaded by the boot
// script in index.html; wireEconomy (below) binds the chart tabs.

import {
  YEARS_2015_2025, GDP_NOMINAL_IDR_TN, GDP_GROWTH_PCT, GDP_PER_CAPITA_YEARS,
  GDP_PER_CAPITA_IDR_M, INFLATION_DEC_PCT, GDP_SECTORS_2025, TRADE_YEARS,
  TRADE_BALANCE_USD_BN, EXPORTS_2025_USD_BN, IMPORTS_2025_USD_BN,
  GDP_EXPENDITURE_2025, EXPORT_STRUCTURE_2025, CPI_ANATOMY_DEC_2025,
  EXPORTS_NON_OIL_2025_USD_BN, EXPORTS_OIL_GAS_2025_USD_BN,
} from './data-national.js';
import { lineChart, barChart, hbarChart, CHART_COLORS } from './charts.js';
import { fmtPct, fmtSignedPct } from './format.js';

export const ECONOMY_CHARTS = {
  level: () => lineChart({ labels: YEARS_2015_2025, values: GDP_NOMINAL_IDR_TN, color: CHART_COLORS.GOLD, labelEvery: 2 }),
  growth: () => lineChart({ labels: YEARS_2015_2025, values: GDP_GROWTH_PCT, unit: '%', color: CHART_COLORS.ACCENT }),
  percapita: () => barChart({ labels: GDP_PER_CAPITA_YEARS, values: GDP_PER_CAPITA_IDR_M, color: CHART_COLORS.TEAL }),
};

export function wireEconomy(root) {
  root.querySelectorAll('.tab[data-chart]').forEach((tab) => {
    tab.addEventListener('click', () => {
      root.querySelectorAll('.tab[data-chart]').forEach((t) => t.classList.toggle('active', t === tab));
      root.querySelector('#economy-chart').innerHTML = ECONOMY_CHARTS[tab.dataset.chart]();
    });
  });
}

export function renderEconomy() {
  const sectors = GDP_SECTORS_2025.map((s) => ({ label: s.name, value: s.share }));
  const expenditureShare = GDP_EXPENDITURE_2025.filter((e) => e.share !== null)
    .map((e) => ({ label: e.name, value: e.share }));
  const expenditureGrowth = GDP_EXPENDITURE_2025
    .map((e) => ({ label: e.name, value: e.growth }));
  const exportMix = EXPORT_STRUCTURE_2025.map((s) => ({ label: s.name, value: s.share }));
  const cpiAnatomy = CPI_ANATOMY_DEC_2025.map((c) => ({ label: c.name, value: c.value }));
  return `
  <section class="page-head">
    <p class="kicker">Section · Economy</p>
    <h2>An economy of IDR 23,821 trillion</h2>
    <p class="lede-text">Output at current prices reached IDR 23,821.1 trillion in 2025 (about US$1.43 trillion),
    with GDP per capita of IDR 83.7 million — US$5,083. Switch the chart between the level of GDP, its growth
    rate, and output per person.</p>
  </section>

  <article class="panel">
    <div class="panel-head">
      <h3>Gross domestic product</h3>
      <div class="tabs" role="tablist" aria-label="GDP chart choice">
        <button class="tab active" data-chart="level" role="tab">GDP level (IDR tn)</button>
        <button class="tab" data-chart="growth" role="tab">Growth (% y/y)</button>
        <button class="tab" data-chart="percapita" role="tab">Per capita (IDR M)</button>
      </div>
    </div>
    <div id="economy-chart">${ECONOMY_CHARTS.level()}</div>
    <p class="source-line">Table ID-01/02 · BPS OSN No. 18/02/Th. XXIX (5 Feb 2026). Per-capita bars run 2019–2025.</p>
  </article>

  <div class="two-col">
    <article class="panel">
      <h3>What the economy is made of — 2025</h3>
      ${hbarChart({ rows: sectors, format: (v) => fmtPct(v) })}
      <p>Manufacturing is the largest industry at 19.07% of GDP and grew 5.30% in 2025; mining was the
      only top sector to shrink (−0.66%). Transport &amp; storage grew fastest of the large sectors, 8.87%.</p>
      <p class="source-line">Table ID-03 · BPS, GDP by industry, full-year 2025. “All other” is the residual of the 17-sector table.</p>
    </article>

    <article class="panel">
      <h3>Prices: inflation back inside the target band</h3>
      ${lineChart({ labels: YEARS_2015_2025, values: INFLATION_DEC_PCT, unit: '%', color: CHART_COLORS.GOLD, labelEvery: 2 })}
      <p>December 2025 inflation was 2.92% year on year — core 2.38%, volatile food 6.21%, administered
      prices 1.93% — inside Bank Indonesia’s 2.5% ± 1% corridor. The 2026 monthly rate spiked to 4.8% in
      February before easing to 3.2% by October.</p>
      <p class="source-line">Table ID-04 · BPS CPI via Bank Indonesia (5 Jan 2026) and monthly CPI releases.</p>
    </article>
  </div>

  <div class="two-col">
    <article class="panel">
      <h3>Who does the spending — GDP by expenditure, 2025</h3>
      <h4>Share of GDP, %</h4>
      ${hbarChart({ rows: expenditureShare, format: (v) => fmtPct(v), labelWidth: 168 })}
      <h4>Growth in 2025, % year on year</h4>
      ${hbarChart({ rows: expenditureGrowth, format: (v) => fmtSignedPct(v), labelWidth: 168 })}
      <p>Households account for <strong>53.88%</strong> of GDP and grew 4.98% in 2025, contributing 2.62 of the
      5.11 growth points. Fixed investment took 28.77% and grew 5.09% — its fastest since 2019 — while
      exports of goods and services were the fastest-growing component of all, up
      <strong>${fmtSignedPct(7.03)}</strong>. Together, consumption and investment are 82.65% of the economy.</p>
      <p class="source-line">Table ID-10 · BPS OSN No. 18/02/Th. XXIX (5 Feb 2026), GDP by expenditure at current prices. The source table reports shares for household consumption and fixed investment; all four components appear in the growth chart.</p>
    </article>

    <article class="panel">
      <h3>Anatomy of a print: December 2025 inflation</h3>
      ${hbarChart({ rows: cpiAnatomy, format: (v) => fmtPct(v), labelWidth: 168 })}
      <p>Food did the damage, as usual: the food, beverages &amp; tobacco group rose <strong>4.58%</strong> over
      the year and contributed 1.33 of the 2.92 headline points — the largest group contribution — while
      gold jewellery was the single biggest contributing commodity of 2025.</p>
      <p class="source-line">Table ID-11 · BPS CPI release (Berita Resmi Statistik, 5 Jan 2026). Bars: year-on-year rates, %.</p>
    </article>
  </div>

  <article class="panel">
    <div class="panel-head"><h3>Trade: six straight years of surplus</h3></div>
    ${barChart({ labels: TRADE_YEARS, values: TRADE_BALANCE_USD_BN, color: CHART_COLORS.TEAL, unit: '' })}
    <p>In 2025 exports rose 6.15% to <strong>US$${EXPORTS_2025_USD_BN} billion</strong> while imports rose 2.83% to
    <strong>US$${IMPORTS_2025_USD_BN} billion</strong>, leaving a surplus of <strong>US$41.05 billion</strong> — December 2025 was the
    68th consecutive monthly surplus. The largest bilateral surpluses were with the United States
    (US$18.11 bn), India (US$13.49 bn) and the Philippines (US$8.42 bn); oil &amp; gas ran a
    US$19.70 billion deficit against a US$60.75 billion non-oil surplus.</p>
    <p class="source-line">Table ID-05 · BPS press release, 2 Feb 2026. Bars: merchandise trade balance, US$ billion.</p>
  </article>

  <article class="panel">
    <h3>What Indonesia sells — exports by sector, 2025</h3>
    ${hbarChart({ rows: exportMix, format: (v) => fmtPct(v), labelWidth: 168 })}
    <p>Four of every five export dollars are manufactured goods. Non-oil exports reached
    <strong>US$${EXPORTS_NON_OIL_2025_USD_BN} billion</strong> (+7.66%) in 2025, while oil &amp; gas exports fell to
    <strong>US$${EXPORTS_OIL_GAS_2025_USD_BN} billion</strong> (−17.69%) — the mirror image of the oil &amp; gas deficit
    in the balance above. Palm oil, jewellery and base metals led the manufacturing rise.</p>
    <p class="source-line">Table ID-12 · BPS trade release, 2 Feb 2026. Bars: share of total merchandise exports, %.</p>
  </article>`;
}
