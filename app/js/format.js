// NusaStats — number and text formatting helpers shared by every view.

export function fmtInt(n) {
  return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function fmtMillions(persons) {
  const m = persons / 1e6;
  return (m >= 100 ? m.toFixed(1) : m >= 10 ? m.toFixed(2) : m.toFixed(3)) + ' M';
}

export function fmtPct(value, digits = 2) {
  return value.toFixed(digits) + '%';
}

export function fmtSignedPct(value, digits = 2) {
  return (value > 0 ? '+' : '') + value.toFixed(digits) + '%';
}

export function fmtIdrM(value) {
  return 'IDR ' + value.toFixed(1) + ' M';
}

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function deltaChip(current, previous, unit = '%') {
  const d = current - previous;
  const arrow = d > 0 ? '▲' : d < 0 ? '▼' : '■';
  return `<span class="delta ${d > 0 ? 'up' : d < 0 ? 'down' : 'flat'}">${arrow} ${Math.abs(d).toFixed(2)}${unit}</span>`;
}
