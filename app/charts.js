// charts.js — inline SVG charts, drawn from the household's own numbers.
// No chart library, no canvas images: plain SVG the browser renders directly.

import { money } from "./store.js";

const PALETTE = ["#2563eb", "#059669", "#d97706", "#dc2626", "#7c3aed", "#0891b2", "#db2777", "#65a30d", "#64748b"];

export function donutChart(rows, size = 260) {
  const total = rows.reduce((s, r) => s + r.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 28;
  const inner = r * 0.62;
  let angle = -Math.PI / 2;
  let slices = "";
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    if (frac <= 0) return;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const xi1 = cx + inner * Math.cos(a1);
    const yi1 = cy + inner * Math.sin(a1);
    const xi0 = cx + inner * Math.cos(a0);
    const yi0 = cy + inner * Math.sin(a0);
    slices += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${PALETTE[i % PALETTE.length]}"><title>${row.label}: ${money(row.value)} (${Math.round(frac * 100)}%)</title></path>`;
  });
  const legend = rows
    .map(
      (row, i) =>
        `<li><span class="swatch" style="background:${PALETTE[i % PALETTE.length]}"></span>${row.label}<strong>${money(row.value)}</strong></li>`
    )
    .join("");
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category donut chart">${slices}<text x="${cx}" y="${cy - 4}" text-anchor="middle" class="donut-total">${money(total)}</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" class="donut-label">spent in Nov</text></svg><ul class="legend">${legend}</ul></div>`;
}

export function trendChart(months, width = 560, height = 240) {
  const padL = 52;
  const padB = 28;
  const padT = 14;
  const max = Math.max(...months.map((m) => Math.max(m.income, m.spending))) * 1.1;
  const plotW = width - padL - 12;
  const plotH = height - padT - padB;
  const bw = plotW / months.length;
  const barW = Math.min(26, bw * 0.32);
  let bars = "";
  months.forEach((m, i) => {
    const x = padL + i * bw + bw / 2;
    const hInc = (m.income / max) * plotH;
    const hSpend = (m.spending / max) * plotH;
    bars += `<rect x="${(x - barW - 3).toFixed(1)}" y="${(padT + plotH - hInc).toFixed(1)}" width="${barW}" height="${hInc.toFixed(1)}" rx="3" fill="#2563eb"><title>${m.month} income ${money(m.income)}</title></rect>`;
    bars += `<rect x="${(x + 3).toFixed(1)}" y="${(padT + plotH - hSpend).toFixed(1)}" width="${barW}" height="${hSpend.toFixed(1)}" rx="3" fill="#f59e0b"><title>${m.month} spending ${money(m.spending)}</title></rect>`;
    bars += `<text x="${x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="axis-label">${m.month}</text>`;
  });
  const grid = [0.25, 0.5, 0.75, 1].map((f) => {
    const y = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - 12}" y2="${y.toFixed(1)}" class="grid-line"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" class="axis-label">${money(Math.round((max * f) / 100) * 100)}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${width} ${height}" class="trend-svg" role="img" aria-label="Monthly income versus spending, June to November">${grid}${bars}</svg>
  <p class="chart-key"><span class="key-dot" style="background:#2563eb"></span> Income &nbsp; <span class="key-dot" style="background:#f59e0b"></span> Spending</p>`;
}

export function incomeVsSpendingBar(income, spending) {
  const max = Math.max(income, spending, 1);
  const incPct = Math.round((income / max) * 100);
  const spendPct = Math.round((spending / max) * 100);
  return `<div class="vs-bars">
    <div class="vs-row"><span>Income</span><div class="bar-track"><div class="bar-fill income" style="width:${incPct}%"></div></div><strong>${money(income)}</strong></div>
    <div class="vs-row"><span>Spending</span><div class="bar-track"><div class="bar-fill spending" style="width:${spendPct}%"></div></div><strong>${money(spending)}</strong></div>
  </div>`;
}
