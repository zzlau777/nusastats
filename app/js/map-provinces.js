// NusaStats — the province map: a tile-grid choropleth of all 38
// provinces. Every province is one square of equal size, placed at its
// approximate geographic position (Sumatra top-left, Papua far right),
// so small provinces — Jakarta, Bali, the Riau Islands — stay legible
// instead of vanishing at archipelago scale, and colour alone carries
// the value of the measure the reader picks. Tiles are live controls:
// clicking one opens that province's detail panel below, exactly like
// clicking its row in the table. Data: js/data-provinces.js — the same
// four BPS series the table uses, so map, table and detail never
// disagree.

import { PROVINCES, provinceById, rankOf } from './data-provinces.js';
import { fmtMillions, fmtPct, fmtIdrM, esc } from './format.js';

// Grid positions [column, row] on an 18 × 8 lattice, west to east.
const TILES = {
  aceh: [0, 0], sumut: [1, 1], sumbar: [1, 2], riau: [2, 2], kepri: [3, 1],
  jambi: [3, 3], bengkulu: [2, 4], sumsel: [3, 4], babel: [4, 4], lampung: [3, 5],
  banten: [3, 6], jakarta: [4, 6], jabar: [5, 6], jateng: [6, 6], yogyakarta: [6, 7],
  jatim: [7, 6], bali: [8, 6], ntb: [9, 6], ntt: [10, 7],
  kalbar: [5, 2], kalteng: [6, 3], kalsel: [7, 4], kaltim: [8, 2], kaltara: [8, 1],
  sulut: [11, 1], gorontalo: [10, 2], sulteng: [11, 2], sulbar: [10, 3],
  sulsel: [11, 4], sultra: [12, 3], malut: [12, 1], maluku: [12, 2],
  pabd: [13, 2], pabar: [14, 1], pateng: [15, 2], papeg: [16, 3],
  papua: [17, 1], pasel: [16, 4],
};

const SHORT = {
  aceh: 'ACE', sumut: 'NSU', sumbar: 'WSU', riau: 'RIA', kepri: 'KRI',
  jambi: 'JAM', bengkulu: 'BEN', sumsel: 'SSU', babel: 'BBL', lampung: 'LAM',
  banten: 'BAN', jakarta: 'JKT', jabar: 'WJA', jateng: 'CJA', yogyakarta: 'YOG',
  jatim: 'EJA', bali: 'BAL', ntb: 'WNT', ntt: 'ENT', kalbar: 'WKA',
  kalteng: 'CKA', kalsel: 'SKA', kaltim: 'EKA', kaltara: 'NKA', sulut: 'NSL',
  gorontalo: 'GOR', sulteng: 'CSL', sulsel: 'SSL', sultra: 'SES', sulbar: 'WSL',
  maluku: 'MAL', malut: 'NMA', pabar: 'WPA', pabd: 'SWP', pateng: 'CPA',
  papeg: 'HPA', papua: 'PAP', pasel: 'SPA',
};

// One ramp per measure, from the panel dark to the measure's hue.
// Population and output per resident are heavily skewed (West Java is
// 68× North Kalimantan by people), so they are scaled by square root;
// poverty and HDI are near-linear in the raw figures.
export const MAP_METRICS = [
  { key: 'grdpPc2025', label: 'GRDP per capita', hue: '#d9a441', scale: 'sqrt', format: (v) => fmtIdrM(v) },
  { key: 'pop2025', label: 'Population', hue: '#3fa08c', scale: 'sqrt', format: (v) => fmtMillions(v) },
  { key: 'poverty', label: 'Poverty rate', hue: '#e5484d', scale: 'linear', format: (v) => fmtPct(v, 1) },
  { key: 'hdi2025', label: 'HDI 2025', hue: '#9a7fd0', scale: 'linear', format: (v) => v.toFixed(2) },
];

const LOW = [27, 34, 46]; // #1b222e — the panel dark every ramp starts from
let metricKey = 'grdpPc2025';
let selectedId = 'jabar';
let onSelect = null;

function metric() {
  return MAP_METRICS.find((m) => m.key === metricKey) || MAP_METRICS[0];
}

function hexToRgb(hex) {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
}

function fillFor(m, value, min, max) {
  let t = (value - min) / (max - min || 1);
  if (m.scale === 'sqrt') t = Math.sqrt(Math.max(0, t));
  const hue = hexToRgb(m.hue);
  const mix = LOW.map((c, i) => Math.round(c + (hue[i] - c) * (0.12 + 0.88 * t)));
  return { css: `rgb(${mix[0]},${mix[1]},${mix[2]})`, t };
}

function mapSvg() {
  const m = metric();
  const values = PROVINCES.map((p) => p[m.key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const pitch = 40, tile = 36, pad = 2;
  const tiles = PROVINCES.map((p) => {
    const [col, row] = TILES[p.id];
    const { css, t } = fillFor(m, p[m.key], min, max);
    const ink = t > 0.42 ? '#14100a' : '#e8e4da';
    return `<g class="tile${p.id === selectedId ? ' sel' : ''}" data-id="${p.id}" transform="translate(${pad + col * pitch},${pad + row * pitch})" tabindex="0" role="button" aria-label="${esc(p.name)}">
      <title>${esc(p.name)} — ${esc(m.label)}: ${esc(m.format(p[m.key]))}</title>
      <rect width="${tile}" height="${tile}" rx="5" fill="${css}"></rect>
      <text x="${tile / 2}" y="${tile / 2 + 4}" text-anchor="middle" fill="${ink}">${SHORT[p.id]}</text>
    </g>`;
  }).join('');
  return `<svg class="prov-map" viewBox="0 0 ${pad * 2 + 18 * pitch} ${pad * 2 + 8 * pitch}" role="group" aria-label="Tile-grid map of the 38 provinces, coloured by ${esc(m.label)}">${tiles}</svg>`;
}

function legendHtml() {
  const m = metric();
  const values = PROVINCES.map((p) => p[m.key]);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const swatches = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const v = min + (max - min) * (m.scale === 'sqrt' ? f * f : f);
    return `<i style="background:${fillFor(m, v, min, max).css}"></i>`;
  }).join('');
  return `<span>${esc(m.format(min))}</span><span class="swatches">${swatches}</span><span>${esc(m.format(max))}</span>
    <span class="map-legend-note">· one square per province, at its approximate position</span>`;
}

function readoutHtml() {
  const p = provinceById(selectedId) || PROVINCES[0];
  const m = metric();
  return `<strong>${esc(p.name)}</strong> · ${esc(m.label)}: <strong>${esc(m.format(p[m.key]))}</strong>
    · rank #${rankOf(PROVINCES, p, m.key)} of 38 · ${esc(p.island)} — click any square to open that province below.`;
}

export function mapPanelHtml() {
  return `
    <div class="panel-head">
      <h3>The archipelago at a glance</h3>
      <div class="tabs" id="map-tabs" role="tablist" aria-label="Map measure">
        ${MAP_METRICS.map((m) => `<button type="button" class="tab${m.key === metricKey ? ' active' : ''}" data-metric="${m.key}">${esc(m.label)}</button>`).join('')}
      </div>
    </div>
    <div id="map-out"></div>
    <div class="map-legend" id="map-legend"></div>
    <p class="map-readout" id="map-readout"></p>`;
}

function paint(root) {
  root.querySelector('#map-out').innerHTML = mapSvg();
  root.querySelector('#map-legend').innerHTML = legendHtml();
  root.querySelector('#map-readout').innerHTML = readoutHtml();
  root.querySelectorAll('#map-tabs .tab').forEach((b) =>
    b.classList.toggle('active', b.dataset.metric === metricKey));
  root.querySelectorAll('#map-out .tile').forEach((g) => {
    const pick = () => {
      selectedId = g.dataset.id;
      paint(root);
      if (onSelect) onSelect(selectedId);
    };
    g.addEventListener('click', pick);
    g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
  });
}

export function wireMapPanel(root, opts = {}) {
  if (opts.selectedId) selectedId = opts.selectedId;
  onSelect = opts.onSelect || null;
  root.querySelectorAll('#map-tabs .tab').forEach((b) =>
    b.addEventListener('click', () => { metricKey = b.dataset.metric; paint(root); }));
  paint(root);
}

// Keeps the map's outline and readout in step when the selection
// changes elsewhere (a table-row click in views-provinces.js).
export function syncMapSelection(root, id) {
  if (!root.querySelector('#map-out')) return;
  selectedId = id;
  root.querySelectorAll('#map-out .tile').forEach((g) =>
    g.classList.toggle('sel', g.dataset.id === id));
  root.querySelector('#map-readout').innerHTML = readoutHtml();
}
