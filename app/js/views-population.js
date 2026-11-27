// NusaStats — Population & society: the SUPAS 2025 count, poverty, work
// and human development.

import {
  YEARS_2015_2025, POPULATION_MIDYEAR_M, POVERTY_MARCH_PCT,
  UNEMPLOYMENT_FEB_PCT, HDI_YEARS, HDI_INDEX, LABOUR_AUG_2025,
} from './data-national.js';
import { lineChart, hbarChart, CHART_COLORS } from './charts.js';
import { fmtPct } from './format.js';

export function renderPopulation() {
  return `
  <section class="page-head">
    <p class="kicker">Section · Population &amp; society</p>
    <h2>284.4 million people, and slowly older</h2>
    <p class="lede-text">The 2025 Intercensal Survey (SUPAS) counted 284,667,253 residents; the mid-year
    projection used for per-capita figures is 284.44 million. Population still grows about 1.08% a year,
    fertility is 2.13 children per woman — near replacement — and the share aged 60+ has climbed from
    7.59% in 2010 to 11.97%. Java holds 55.65% of everyone.</p>
  </section>

  <div class="two-col">
    <article class="panel">
      <h3>Population, mid-year (million)</h3>
      ${lineChart({ labels: YEARS_2015_2025, values: POPULATION_MIDYEAR_M, color: CHART_COLORS.TEAL, labelEvery: 2 })}
      <p class="source-line">Table ID-06 · BPS mid-year projections; 2020 is the census count (270.20 M, Sep 2020).</p>
    </article>

    <article class="panel">
      <h3>Human Development Index (IPM)</h3>
      ${lineChart({ labels: HDI_YEARS, values: HDI_INDEX, color: CHART_COLORS.GOLD, labelEvery: 1 })}
      <p>The index reached <strong>76.59 in 2026</strong>. Its 2025 components: life expectancy 74.47 years,
      expected schooling 13.30 years, mean schooling 9.07 years, adjusted real expenditure of
      IDR 12.802 million a year. Jakarta scores 85.05; Highland Papua 54.91.</p>
      <p class="source-line">Table ID-07 · BPS OSN No. 104/11/Th. XXVIII (5 Nov 2025) and the 2026 release.</p>
    </article>
  </div>

  <div class="two-col">
    <article class="panel">
      <h3>Poverty: the March rate (%)</h3>
      ${lineChart({ labels: YEARS_2015_2025, values: POVERTY_MARCH_PCT, unit: '%', color: CHART_COLORS.ACCENT, labelEvery: 2 })}
      <p>March 2025: <strong>8.47%</strong>, 23.85 million people below a poverty line of IDR 609,160 per person
      per month; extreme poverty (US$2.15 a day, 2017 PPP) was 0.85%. By March 2026 the rate reached
      8.07% (22.93 million) — urban 6.34%, rural 10.67%. Java holds the most poor people (12.56 million);
      Maluku &amp; Papua the highest rate (18.90%).</p>
      <p class="source-line">Table ID-08 · BPS OSN No. 63/07/Th. XXVIII, Tables 1–2; 2026 releases.</p>
    </article>

    <article class="panel">
      <h3>Work: open unemployment, February (%)</h3>
      ${lineChart({ labels: YEARS_2015_2025, values: UNEMPLOYMENT_FEB_PCT, unit: '%', color: CHART_COLORS.TEAL, labelEvery: 2 })}
      <p>February 2025: a labour force of 153.05 million, 145.77 million employed, <strong>4.76%</strong> openly
      unemployed (7.28 million). Participation was 70.6%. The quality question sits underneath:
      59.40% of workers are informal, and unemployment among 15–24 year olds was 16.2% — highest for
      vocational-school graduates at 8.0% by education.</p>
      <p class="source-line">Table ID-09 · BPS Sakernas, February 2025 round (5 May 2025).</p>
    </article>
  </div>

  <article class="panel">
    <div class="panel-head"><h3>The labour market in August 2025 — the fuller picture</h3></div>
    <div class="detail-grid">
      <div class="stat"><span class="stat-label">Labour force</span><strong>${LABOUR_AUG_2025.labourForceM.toFixed(2)} M</strong><span class="stat-note">${LABOUR_AUG_2025.employedM.toFixed(2)} M employed</span></div>
      <div class="stat"><span class="stat-label">Participation (TPAK)</span><strong>${fmtPct(LABOUR_AUG_2025.participationPct)}</strong><span class="stat-note">Men ${fmtPct(LABOUR_AUG_2025.participationMenPct, 1)} · women ${fmtPct(LABOUR_AUG_2025.participationWomenPct, 1)}</span></div>
      <div class="stat"><span class="stat-label">Average employee wage</span><strong>IDR ${LABOUR_AUG_2025.averageWageIdrM.toFixed(2)} M</strong><span class="stat-note">Per month, +${LABOUR_AUG_2025.wageGrowthPct}% on August 2024</span></div>
      <div class="stat"><span class="stat-label">Informal work</span><strong>${fmtPct(LABOUR_AUG_2025.informalSharePct)}</strong><span class="stat-note">Formal work ${fmtPct(LABOUR_AUG_2025.formalSharePct)} of the employed</span></div>
      <div class="stat"><span class="stat-label">Youth unemployment, 15–24</span><strong>${fmtPct(LABOUR_AUG_2025.youthUnemploymentPct)}</strong><span class="stat-note">Against ${fmtPct(LABOUR_AUG_2025.unemploymentPct)} at all ages</span></div>
    </div>
    <div class="labour-chart">
      <h4>Where the jobs are — employment by sector, August 2025</h4>
      ${hbarChart({ rows: LABOUR_AUG_2025.sectors.map((s) => ({ label: s.name, value: s.share })), format: (v) => fmtPct(v), labelWidth: 210 })}
    </div>
    <p>Agriculture still employs more than a quarter of all workers, and ${fmtPct(LABOUR_AUG_2025.partTimeSharePct, 1)} of the
    employed work part-time. The August round is the survey’s detailed cut; the February round above is the
    one that yields the long provincial series.</p>
    <p class="source-line">Table ID-13 · BPS OSN No. 103/11/Th. XXVIII (5 Nov 2025); sector shares from BPS Labour Market Indicators, August 2025. “All other sectors” is the residual of the three published shares (derived).</p>
  </article>`;
}
