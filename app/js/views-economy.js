// NusaStats — Economy: GDP with switchable chart tabs, sector structure,
// prices and external trade. Tabs are wired in app.js via data attributes.

import {
  YEARS_2015_2025, GDP_NOMINAL_IDR_TN, GDP_GROWTH_PCT, GDP_PER_CAPITA_YEARS,
  GDP_PER_CAPITA_IDR_M, INFLATION_DEC_PCT, GDP_SECTORS_2025, TRADE_YEARS,
  TRADE_BALANCE_USD_BN, EXPORTS_2025_USD_BN, IMPORTS_2025_USD_BN,
} from './data-national.js';
import { lineChart, barChart, hbarChart, CHART_COLORS } from './charts.js';
import { fmtPct } from './format.js';

export const ECONOMY_CHARTS = {
  level: () => lineChart({ labels: YEARS_2015_2025, values: GDP_NOMINAL_IDR_TN, color: CHART_COLORS.GOLD, labelEvery: 2 }),
  growth: () => lineChart({ labels: YEARS_2015_2025, values: GDP_GROWTH_PCT, unit: '%', color: CHART_COLORS.ACCENT }),
  percapita: () => barChart({ labels: GDP_PER_CAPITA_YEARS, values: GDP_PER_CAPITA_IDR_M, color: CHART_COLORS.TEAL }),
};

export function renderEconomy() {
  const sectors = GDP_SECTORS_2025.map((s) => ({ label: s.name, value: s.share }));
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

  <article class="panel">
    <div class="panel-head"><h3>Trade: five years of surplus</h3></div>
    ${barChart({ labels: TRADE_YEARS, values: TRADE_BALANCE_USD_BN, color: CHART_COLORS.TEAL, unit: '' })}
    <p>In 2025 exports rose 6.15% to <strong>US$${EXPORTS_2025_USD_BN} billion</strong> while imports rose 2.83% to
    <strong>US$${IMPORTS_2025_USD_BN} billion</strong>, leaving a surplus of <strong>US$41.05 billion</strong> — December 2025 was the
    68th consecutive monthly surplus. The largest bilateral surpluses were with the United States
    (US$18.11 bn), India (US$13.49 bn) and the Philippines (US$8.42 bn); oil &amp; gas ran a
    US$19.70 billion deficit against a US$60.75 billion non-oil surplus.</p>
    <p class="source-line">Table ID-05 · BPS press release, 2 Feb 2026. Bars: merchandise trade balance, US$ billion.</p>
  </article>`;
}
