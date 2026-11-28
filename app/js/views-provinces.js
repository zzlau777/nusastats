// NusaStats — Provinces: a searchable, sortable table of all 38 provinces,
// a detail panel per province, and a two-province comparison tool.
// Data: js/data-provinces.js (SUPAS 2025 population, BPS GRDP per capita,
// SUSENAS March 2025 poverty).

import { PROVINCES, ISLANDS, NATIONAL_BENCHMARK, provinceById, rankOf } from './data-provinces.js';
import { mapPanelHtml, wireMapPanel, syncMapSelection } from './map-provinces.js';
import { hbarChart, CHART_COLORS } from './charts.js';
import { fmtInt, fmtMillions, fmtPct, fmtIdrM, esc } from './format.js';

const state = {
  query: '',
  island: 'All islands',
  sortKey: 'pop2025',
  sortDir: -1,
  selectedId: 'jabar',
  compareA: 'jakarta',
  compareB: 'papeg',
};

const SORTS = [
  { key: 'pop2025', label: 'Population' },
  { key: 'grdpPc2025', label: 'GRDP per capita' },
  { key: 'poverty', label: 'Poverty rate' },
  { key: 'hdi2025', label: 'HDI 2025' },
  { key: 'name', label: 'Name A–Z' },
];

function filtered() {
  let list = PROVINCES.filter((p) =>
    (state.island === 'All islands' || p.island === state.island) &&
    (p.name.toLowerCase().includes(state.query) || p.capital.toLowerCase().includes(state.query)));
  list = [...list].sort((a, b) => {
    const k = state.sortKey;
    const d = k === 'name' ? a.name.localeCompare(b.name) : a[k] - b[k];
    return d * (k === 'name' ? 1 : state.sortDir);
  });
  return list;
}

function poorEstimate(p) {
  return Math.round((p.pop2025 * p.poverty) / 100);
}

export function provinceDetailHtml(p) {
  const share = (p.pop2025 / NATIONAL_BENCHMARK.popTotal2025) * 100;
  const grdpDelta = p.grdpPc2025 - p.grdpPc2024;
  return `
    <div class="detail-head">
      <div>
        <p class="kicker">${esc(p.island)} · Capital ${esc(p.capital)}</p>
        <h3>${esc(p.name)}</h3>
      </div>
      <div class="detail-rank">Province #${rankOf(PROVINCES, p, 'pop2025')} of 38 by population</div>
    </div>
    <div class="detail-grid">
      <div class="stat"><span class="stat-label">Population (SUPAS 2025)</span><strong>${fmtInt(p.pop2025)}</strong><span class="stat-note">${share.toFixed(2)}% of Indonesia</span></div>
      <div class="stat"><span class="stat-label">GRDP per capita 2025</span><strong>${fmtIdrM(p.grdpPc2025)}</strong><span class="stat-note">2024: ${fmtIdrM(p.grdpPc2024)} (${grdpDelta >= 0 ? '+' : ''}${grdpDelta.toFixed(1)} M) · rank #${rankOf(PROVINCES, p, 'grdpPc2025')}</span></div>
      <div class="stat"><span class="stat-label">Poverty rate, Mar 2025</span><strong>${fmtPct(p.poverty)}</strong><span class="stat-note">National ${fmtPct(NATIONAL_BENCHMARK.povertyNationalMar2025)} · ≈ ${fmtMillions(poorEstimate(p))} poor residents (derived)</span></div>
      <div class="stat"><span class="stat-label">Output per resident vs nation</span><strong>${(p.grdpPc2025 / NATIONAL_BENCHMARK.grdpPcNational2025).toFixed(2)}×</strong><span class="stat-note">National GDP per capita ${fmtIdrM(NATIONAL_BENCHMARK.grdpPcNational2025)}</span></div>
      <div class="stat"><span class="stat-label">HDI 2025</span><strong>${p.hdi2025.toFixed(2)}</strong><span class="stat-note">National ${NATIONAL_BENCHMARK.hdiNational2025.toFixed(2)} · rank #${rankOf(PROVINCES, p, 'hdi2025')}</span></div>
    </div>`;
}

function compareHtml() {
  const a = provinceById(state.compareA);
  const b = provinceById(state.compareB);
  if (!a || !b) return '';
  const rows = [
    { label: 'Population (2025)', av: fmtInt(a.pop2025), bv: fmtInt(b.pop2025), aw: a.pop2025 > b.pop2025, bw: b.pop2025 > a.pop2025 },
    { label: 'GRDP per capita 2025', av: fmtIdrM(a.grdpPc2025), bv: fmtIdrM(b.grdpPc2025), aw: a.grdpPc2025 > b.grdpPc2025, bw: b.grdpPc2025 > a.grdpPc2025 },
    { label: 'GRDP per capita 2024', av: fmtIdrM(a.grdpPc2024), bv: fmtIdrM(b.grdpPc2024), aw: a.grdpPc2024 > b.grdpPc2024, bw: b.grdpPc2024 > a.grdpPc2024 },
    { label: 'Poverty rate, Mar 2025', av: fmtPct(a.poverty), bv: fmtPct(b.poverty), aw: a.poverty < b.poverty, bw: b.poverty < a.poverty },
    { label: 'HDI 2025', av: a.hdi2025.toFixed(2), bv: b.hdi2025.toFixed(2), aw: a.hdi2025 > b.hdi2025, bw: b.hdi2025 > a.hdi2025 },
    { label: 'Poor residents (derived)', av: fmtMillions(poorEstimate(a)), bv: fmtMillions(poorEstimate(b)), aw: false, bw: false },
  ];
  // One mini-chart per measure, each on its own scale: GRDP per capita
  // (hundreds of IDR millions), HDI (0–100) and poverty (%) differ by
  // orders of magnitude, so a single shared axis made the smaller
  // measures unreadable and implied cross-measure comparisons that do
  // not exist. Within a measure the two bars share one scale and are
  // directly comparable; the note under the charts says exactly that.
  const chartGroups = [
    { title: 'GRDP per capita 2025 · IDR million', rows: [
      { label: a.name, value: a.grdpPc2025, text: fmtIdrM(a.grdpPc2025), color: CHART_COLORS.GOLD },
      { label: b.name, value: b.grdpPc2025, text: fmtIdrM(b.grdpPc2025), color: CHART_COLORS.TEAL },
    ] },
    { title: 'HDI 2025 · index, 0–100', rows: [
      { label: a.name, value: a.hdi2025, text: a.hdi2025.toFixed(2), color: CHART_COLORS.GOLD },
      { label: b.name, value: b.hdi2025, text: b.hdi2025.toFixed(2), color: CHART_COLORS.TEAL },
    ] },
    { title: 'Poverty rate, Mar 2025 · % of residents', rows: [
      { label: a.name, value: a.poverty, text: fmtPct(a.poverty, 1), color: CHART_COLORS.GOLD },
      { label: b.name, value: b.poverty, text: fmtPct(b.poverty, 1), color: CHART_COLORS.TEAL },
    ] },
  ];
  return `
    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead><tr><th>Measure</th><th>${esc(a.name)}</th><th>${esc(b.name)}</th></tr></thead>
        <tbody>${rows.map((r) => `<tr><td>${r.label}</td><td class="${r.aw ? 'win' : ''}">${r.av}</td><td class="${r.bw ? 'win' : ''}">${r.bv}</td></tr>`).join('')}</tbody>
      </table>
    </div>
    ${chartGroups.map((g) => `<h4>${esc(g.title)}</h4>${hbarChart({ rows: g.rows, labelWidth: 176 })}`).join('')}
    <p class="source-line">Each measure is drawn on its own scale — compare the two provinces within a measure; bar lengths are not comparable across measures.</p>
    <p class="compare-verdict">${esc(a.name)} produces <strong>${(a.grdpPc2025 / b.grdpPc2025).toFixed(1)}×</strong> the output
    per resident of ${esc(b.name)}; ${esc(a.pop2025 > b.pop2025 ? a.name : b.name)} is home to
    <strong>${(Math.max(a.pop2025, b.pop2025) / Math.min(a.pop2025, b.pop2025)).toFixed(1)}×</strong> as many people.</p>`;
}

export function renderProvinces() {
  const options = (sel) => PROVINCES.map((p) => `<option value="${p.id}" ${p.id === sel ? 'selected' : ''}>${esc(p.name)}</option>`).join('');
  return `
  <section class="page-head">
    <p class="kicker">Section · Provinces</p>
    <h2>38 provinces, four official lenses</h2>
    <p class="lede-text">Population from SUPAS 2025, output per resident from BPS provincial GRDP,
    poverty from SUSENAS March 2025, human development from the BPS HDI release. Start with the map —
    one square per province, coloured by the measure you pick — then search, sort, click a province
    for its panel, and compare any two head to head.</p>
  </section>

  <article class="panel" id="map-panel">
    ${mapPanelHtml()}
  </article>

  <article class="panel">
    <div class="controls">
      <label class="control grow">Search
        <input id="prov-search" type="search" placeholder="Province or capital…" value="${esc(state.query)}">
      </label>
      <label class="control">Island group
        <select id="prov-island">${ISLANDS.map((i) => `<option ${i === state.island ? 'selected' : ''}>${i}</option>`).join('')}</select>
      </label>
      <label class="control">Sort by
        <select id="prov-sort">${SORTS.map((s) => `<option value="${s.key}" ${s.key === state.sortKey ? 'selected' : ''}>${s.label}</option>`).join('')}</select>
      </label>
      <label class="control">Order
        <select id="prov-dir"><option value="-1" ${state.sortDir === -1 ? 'selected' : ''}>High → low</option><option value="1" ${state.sortDir === 1 ? 'selected' : ''}>Low → high</option></select>
      </label>
    </div>
    <div id="prov-table"></div>
    <p class="source-line">Tables ID-07/14/15 · BPS SUPAS 2025; BPS GRDP by Province 2021–2025, Table 3; BPS OSN No. 63/07/Th. XXVIII, Table 8; BPS OSN No. 104/11/Th. XXVIII, Table 2 (HDI).</p>
  </article>

  <article class="panel" id="prov-detail"></article>

  <article class="panel" id="compare-panel">
    <div class="panel-head">
      <h3>Compare two provinces</h3>
      <div class="controls inline">
        <label class="control">Province A <select id="compare-a">${options(state.compareA)}</select></label>
        <label class="control">Province B <select id="compare-b">${options(state.compareB)}</select></label>
      </div>
    </div>
    <div id="compare-out"></div>
  </article>`;
}

function tableHtml() {
  const list = filtered();
  const rows = list.map((p, i) => `
    <tr data-id="${p.id}" class="${p.id === state.selectedId ? 'selected' : ''}" tabindex="0">
      <td class="num">${i + 1}</td>
      <td><strong>${esc(p.name)}</strong><span class="cell-sub">${esc(p.capital)}</span></td>
      <td>${esc(p.island)}</td>
      <td class="num">${fmtInt(p.pop2025)}</td>
      <td class="num">${p.grdpPc2025.toFixed(1)}</td>
      <td class="num">${fmtPct(p.poverty, 1)}</td>
      <td class="num">${p.hdi2025.toFixed(2)}</td>
    </tr>`).join('');
  return `<div class="table-scroll"><table class="prov-table">
    <thead><tr><th>#</th><th>Province</th><th>Island group</th><th class="num">Population 2025</th><th class="num">GRDP pc 2025 (IDR M)</th><th class="num">Poverty %</th><th class="num">HDI 2025</th></tr></thead>
    <tbody>${rows || '<tr><td colspan="7">No province matches that search.</td></tr>'}</tbody>
  </table></div>
  <p class="table-count">${list.length} of 38 provinces shown</p>`;
}

function refresh(root) {
  root.querySelector('#prov-table').innerHTML = tableHtml();
  const sel = provinceById(state.selectedId) || PROVINCES[0];
  root.querySelector('#prov-detail').innerHTML = provinceDetailHtml(sel);
  syncMapSelection(root, state.selectedId);
  root.querySelector('#compare-out').innerHTML = compareHtml();
  root.querySelectorAll('#prov-table tbody tr[data-id]').forEach((tr) => {
    tr.addEventListener('click', () => { state.selectedId = tr.dataset.id; refresh(root); });
    tr.addEventListener('keydown', (e) => { if (e.key === 'Enter') { state.selectedId = tr.dataset.id; refresh(root); } });
  });
}

export function wireProvinces(root) {
  const on = (sel, ev, fn) => root.querySelector(sel)?.addEventListener(ev, fn);
  on('#prov-search', 'input', (e) => { state.query = e.target.value.trim().toLowerCase(); refresh(root); });
  on('#prov-island', 'change', (e) => { state.island = e.target.value; refresh(root); });
  on('#prov-sort', 'change', (e) => { state.sortKey = e.target.value; refresh(root); });
  on('#prov-dir', 'change', (e) => { state.sortDir = Number(e.target.value); refresh(root); });
  on('#compare-a', 'change', (e) => { state.compareA = e.target.value; refresh(root); });
  on('#compare-b', 'change', (e) => { state.compareB = e.target.value; refresh(root); });
  wireMapPanel(root, {
    selectedId: state.selectedId,
    onSelect: (id) => { state.selectedId = id; refresh(root); },
  });
  refresh(root);
}

export function setProvinceState(patch) {
  Object.assign(state, patch);
}
