// NusaStats — dependency-free SVG charts. Every chart is drawn from the
// data arrays in js/data-*.js; nothing is fetched and nothing is a picture
// of a chart made elsewhere. Colours come from CSS variables so charts
// follow the site's dark editorial theme.

const INK = '#e8e4da';
const FAINT = '#8b93a1';
const ACCENT = '#e5484d';
const GOLD = '#d9a441';
const TEAL = '#3fa08c';
const GRID = 'rgba(232,228,218,0.12)';

function scaleLinear(domainMin, domainMax, rangeMin, rangeMax) {
  const span = domainMax - domainMin || 1;
  return (v) => rangeMin + ((v - domainMin) / span) * (rangeMax - rangeMin);
}

function niceMin(values, padRatio = 0.12) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  if (min >= 0) return 0;
  return min - (max - min) * padRatio;
}

function niceMax(values, padRatio = 0.12) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  return max + (max - min) * padRatio;
}

// Tiny inline trend for KPI cards: line + soft area + last-point dot.
export function sparkline(values, { width = 120, height = 34, color = GOLD } = {}) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const x = scaleLinear(0, values.length - 1, 2, width - 2);
  const y = scaleLinear(min, max === min ? min + 1 : max, height - 4, 3);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  const area = `M${pts.join(' L')} L${x(values.length - 1).toFixed(1)},${height} L2,${height} Z`;
  const last = values.length - 1;
  return `<svg class="spark" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" aria-hidden="true">
    <path d="${area}" fill="${color}" opacity="0.14"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>
    <circle cx="${x(last).toFixed(1)}" cy="${y(values[last]).toFixed(1)}" r="2.6" fill="${color}"/>
  </svg>`;
}

// Full line chart with y gridlines, first/last value labels and year ticks.
export function lineChart({ labels, values, width = 640, height = 260, color = ACCENT, unit = '', zeroLine = true, labelEvery = 2 }) {
  const padL = 44, padR = 14, padT = 16, padB = 26;
  const min = niceMin(values);
  const max = niceMax(values);
  const x = scaleLinear(0, values.length - 1, padL, width - padR);
  const y = scaleLinear(min, max, height - padB, padT);
  const pts = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
  let grid = '';
  for (let g = 0; g <= 3; g++) {
    const gv = min + ((max - min) * g) / 3;
    grid += `<line x1="${padL}" x2="${width - padR}" y1="${y(gv)}" y2="${y(gv)}" stroke="${GRID}" stroke-width="1"/>` +
      `<text x="${padL - 6}" y="${y(gv) + 3}" class="chart-axis" text-anchor="end">${gv.toFixed(Math.abs(max - min) < 10 ? 1 : 0)}</text>`;
  }
  const zero = zeroLine && min < 0 ? `<line x1="${padL}" x2="${width - padR}" y1="${y(0)}" y2="${y(0)}" stroke="${FAINT}" stroke-width="1" stroke-dasharray="3 3"/>` : '';
  const ticks = labels.map((lab, i) => (i % labelEvery === 0 || i === labels.length - 1)
    ? `<text x="${x(i)}" y="${height - 6}" class="chart-axis" text-anchor="middle">${lab}</text>` : '').join('');
  const dots = values.map((v, i) => (i === 0 || i === values.length - 1)
    ? `<circle cx="${x(i)}" cy="${y(v)}" r="3" fill="${color}"/><text x="${x(i)}" y="${y(v) - 8}" class="chart-value" text-anchor="${i === 0 ? 'start' : 'end'}">${v}${unit}</text>` : '').join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">
    ${grid}${zero}
    <polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
    ${dots}${ticks}
  </svg>`;
}

// Vertical bars; handles negative values with a baseline and red negatives.
export function barChart({ labels, values, width = 640, height = 260, color = TEAL, unit = '', labelEvery = 1 }) {
  const padL = 44, padR = 14, padT = 16, padB = 26;
  const min = Math.min(0, niceMin(values));
  const max = niceMax(values);
  const y = scaleLinear(min, max, height - padB, padT);
  const slot = (width - padL - padR) / values.length;
  const bw = Math.min(38, slot * 0.62);
  let grid = '';
  for (let g = 0; g <= 3; g++) {
    const gv = min + ((max - min) * g) / 3;
    grid += `<line x1="${padL}" x2="${width - padR}" y1="${y(gv)}" y2="${y(gv)}" stroke="${GRID}"/>` +
      `<text x="${padL - 6}" y="${y(gv) + 3}" class="chart-axis" text-anchor="end">${gv.toFixed(Math.abs(max - min) < 10 ? 1 : 0)}</text>`;
  }
  const bars = values.map((v, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = y(Math.max(v, 0));
    const bottom = y(Math.min(v, 0));
    const fill = v < 0 ? ACCENT : color;
    const tick = i % labelEvery === 0 || i === labels.length - 1
      ? `<text x="${cx}" y="${height - 6}" class="chart-axis" text-anchor="middle">${labels[i]}</text>` : '';
    const val = `<text x="${cx}" y="${v >= 0 ? top - 5 : bottom + 12}" class="chart-value" text-anchor="middle">${v}${unit}</text>`;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${Math.max(1, bottom - top).toFixed(1)}" fill="${fill}" rx="2"/>${val}${tick}`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">${grid}${bars}</svg>`;
}

// Horizontal ranked bars for province metrics; the national benchmark is
// drawn as a dashed marker line when benchmark is given. A row may carry
// its own preformatted `text`, which wins over the shared formatter.
export function hbarChart({ rows, width = 640, rowH = 21, color = GOLD, benchmark = null, format = (v) => v, labelWidth = 118 }) {
  const padL = labelWidth, padR = 96, padT = 4;
  const height = padT * 2 + rows.length * rowH + (benchmark !== null ? 13 : 0);
  const max = Math.max(...rows.map((r) => r.value), benchmark || 0);
  const x = scaleLinear(0, max, padL, width - padR);
  const bench = benchmark !== null
    ? `<line x1="${x(benchmark)}" x2="${x(benchmark)}" y1="0" y2="${height}" stroke="${ACCENT}" stroke-width="1.4" stroke-dasharray="4 3"/>
       <text x="${x(benchmark)}" y="${height - 1}" class="chart-axis" fill="${ACCENT}" text-anchor="middle">national ${format(benchmark)}</text>` : '';
  const bars = rows.map((r, i) => {
    const y0 = padT + i * rowH;
    return `<text x="${padL - 8}" y="${y0 + rowH / 2 + 3}" class="chart-label" text-anchor="end">${r.label}</text>
      <rect x="${padL}" y="${y0 + 3}" width="${Math.max(1, x(r.value) - padL).toFixed(1)}" height="${rowH - 7}" fill="${r.color || color}" rx="2"/>
      <text x="${x(r.value) + 6}" y="${y0 + rowH / 2 + 3}" class="chart-value">${r.text !== undefined ? r.text : format(r.value)}</text>`;
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${width} ${height}" role="img">${bars}${bench}</svg>`;
}

export const CHART_COLORS = { INK, FAINT, ACCENT, GOLD, TEAL };
