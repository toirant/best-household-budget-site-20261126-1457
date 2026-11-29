// views.js — renders every section of the site from the store.
// Each view is a function returning HTML; main.js wires the buttons after render.

import { state, totalIncome, totalSpending, balance, spendingByCategory, budgetTotal, upcomingBills, unpaidBillsTotal, money, moneyCents } from "./store.js";
import { HOUSEHOLD, CATEGORIES, MONTHLY_TREND } from "./data.js";
import { donutChart, trendChart, incomeVsSpendingBar } from "./charts.js";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function progressBar(pct, tone) {
  const clamped = Math.max(0, Math.min(100, pct));
  return `<div class="bar-track"><div class="bar-fill ${tone}" style="width:${clamped}%"></div></div>`;
}

export function dashboardView() {
  const income = totalIncome();
  const spending = totalSpending();
  const left = balance();
  const byCat = spendingByCategory().filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent);
  const recent = [...state.transactions].slice(0, 6);
  const upcoming = upcomingBills();
  return `
  <section class="hero">
    <div><h1>November at a glance</h1>
    <p class="lede">${esc(HOUSEHOLD.name)} — ${esc(HOUSEHOLD.members.join(", "))}. Three people, one pot of money, and a plan we actually stick to.</p></div>
    <div class="hero-note"><strong>${money(left)}</strong><span>left to save or spend this month</span></div>
  </section>
  <div class="cards">
    <article class="stat"><span>Income</span><strong class="good">${money(income)}</strong><small>4 paydays this month</small></article>
    <article class="stat"><span>Spending</span><strong class="bad">${money(spending)}</strong><small>across ${byCat.length} categories</small></article>
    <article class="stat"><span>Balance</span><strong>${money(left)}</strong><small>${Math.round((left / income) * 100)}% of income kept</small></article>
    <article class="stat"><span>Bills still to pay</span><strong>${money(unpaidBillsTotal())}</strong><small>${upcoming.length} bills before the 25th</small></article>
  </div>
  <div class="grid-2">
    <article class="panel"><h2>Income vs spending</h2>${incomeVsSpendingBar(income, spending)}
      <p class="hint">November is our best month yet: spending is down $1,066 on October, mostly because the car stayed home and the market runs got shorter.</p></article>
    <article class="panel"><h2>Where the money went</h2>${donutChart(byCat.map((c) => ({ label: c.category, value: c.spent })), 220)}</article>
  </div>
  <div class="grid-2">
    <article class="panel"><h2>Upcoming bills</h2>
      <ul class="bill-list">${upcoming.map((b) => `<li><span>${esc(b.name)}</span><strong>${money(b.amount)} · due ${b.dueDay} Nov</strong></li>`).join("")}</ul>
      <p><a class="btn" href="#bills">See all bills &amp; recurring →</a></p></article>
    <article class="panel"><h2>Recent transactions</h2>
      <ul class="tx-list">${recent.map((t) => `<li><span>${esc(t.description)}</span><strong class="${t.type === "income" ? "good" : ""}">${t.type === "income" ? "+" : "−"}${money(Math.abs(t.amount))}</strong></li>`).join("")}</ul>
      <p><a class="btn" href="#transactions">All transactions →</a></p></article>
  </div>`;
}

export function transactionsView(filter = "All") {
  const list = state.transactions.filter((t) => filter === "All" || t.category === filter);
  const options = ["All", ...CATEGORIES, "Income"].map((c) => `<option ${c === filter ? "selected" : ""}>${c}</option>`).join("");
  return `
  <h1>Transactions</h1>
  <p class="lede">Every dollar in and out, November 2026. Add one below and the totals on every page update at once.</p>
  <article class="panel"><h2>Add a transaction</h2>
    <form id="add-tx" class="form-grid">
      <label>Date <input type="date" name="date" value="2026-11-29" required></label>
      <label>Description <input type="text" name="description" placeholder="e.g. Shoprite — weekly groceries" required maxlength="80"></label>
      <label>Category <select name="category">${CATEGORIES.map((c) => `<option>${c}</option>`).join("")}</select></label>
      <label>Amount ($) <input type="number" name="amount" min="0.01" step="0.01" placeholder="120.00" required></label>
      <label>Type <select name="type"><option value="expense">Expense</option><option value="income">Income</option></select></label>
      <button class="btn primary" type="submit">Add transaction</button>
    </form>
    <p class="hint" id="add-msg" aria-live="polite"></p>
  </article>
  <article class="panel"><h2>All transactions <span class="count">${list.length}</span></h2>
    <label class="filter">Show <select id="tx-filter">${options}</select></label>
    <table class="tx-table"><thead><tr><th>Date</th><th>Description</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${list.map((t) => `<tr><td>${t.date.slice(5)}</td><td>${esc(t.description)}</td><td>${esc(t.category)}</td><td class="num ${t.type === "income" ? "good" : ""}">${t.type === "income" ? "+" : "−"}${moneyCents(Math.abs(t.amount))}</td><td><button class="link-btn" data-edit="${t.id}">Edit</button> <button class="link-btn danger" data-del="${t.id}">Delete</button></td></tr>`).join("")}</tbody></table>
    <p class="hint">Month totals: income <strong class="good">${money(totalIncome())}</strong> · spending <strong>${money(totalSpending())}</strong> · balance <strong>${money(balance())}</strong></p>
  </article>`;
}

export function budgetsView() {
  const rows = spendingByCategory();
  const total = budgetTotal();
  const spent = totalSpending();
  return `
  <h1>Budgets</h1>
  <p class="lede">One envelope per category. The bar fills as we spend; amber means slow down, red means we have gone over.</p>
  <div class="cards"><article class="stat"><span>Total budgeted</span><strong>${money(total)}</strong><small>9 envelopes</small></article>
  <article class="stat"><span>Total spent</span><strong>${money(spent)}</strong><small>${Math.round((spent / total) * 100)}% of the plan</small></article>
  <article class="stat"><span>Still in the envelopes</span><strong class="good">${money(total - spent)}</strong><small>to last until 30 Nov</small></article></div>
  <article class="panel"><h2>Envelopes for November</h2>
  ${rows.map((r) => {
    const pct = Math.round((r.spent / r.limit) * 100);
    const tone = pct > 100 ? "over" : pct >= 80 ? "warn" : "ok";
    const status = pct > 100 ? `Over by ${money(r.spent - r.limit)}` : `${money(r.limit - r.spent)} left`;
    return `<div class="budget-row"><div class="budget-head"><strong>${esc(r.category)}</strong><span>${money(r.spent)} of ${money(r.limit)} · ${pct}%</span></div>${progressBar(pct, tone)}<small class="${tone === "over" ? "bad" : ""}">${status}</small></div>`;
  }).join("")}
  <p class="hint">Housing is rent plus a small repair fund. Groceries run high this month because Mum is cooking for the whole street on Sundays — worth every dollar.</p></article>`;
}

export function billsView() {
  const total = state.bills.reduce((s, b) => s + b.amount, 0);
  const paidTotal = state.bills.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  return `
  <h1>Bills &amp; recurring</h1>
  <p class="lede">Fixed costs first, everything else after. Tick a bill off the moment it is paid — the dashboard updates.</p>
  <div class="cards"><article class="stat"><span>Monthly bills total</span><strong>${money(total)}</strong><small>${state.bills.length} recurring bills</small></article>
  <article class="stat"><span>Paid so far</span><strong class="good">${money(paidTotal)}</strong><small>${state.bills.filter((b) => b.paid).length} of ${state.bills.length} paid</small></article>
  <article class="stat"><span>Still to pay</span><strong>${money(unpaidBillsTotal())}</strong><small>next: ${upcomingBills()[0] ? esc(upcomingBills()[0].name) : "all done"}</small></article></div>
  <article class="panel"><h2>November bills</h2>
  <table class="tx-table"><thead><tr><th>Bill</th><th>Due</th><th class="num">Amount</th><th>Auto-pay</th><th>Status</th></tr></thead>
  <tbody>${state.bills.map((b) => `<tr><td>${esc(b.name)}</td><td>${b.dueDay} Nov</td><td class="num">${money(b.amount)}</td><td>${b.autopay ? "Yes" : "No"}</td><td><button class="btn small ${b.paid ? "" : "primary"}" data-bill="${esc(b.name)}">${b.paid ? "✓ Paid" : "Mark paid"}</button></td></tr>`).join("")}</tbody></table>
  <p class="hint">Rent, electricity and internet are on auto-pay and leave on the 1st, 5th and 8th. School fees are the only manual bill over $100 — set a phone reminder for the 25th.</p></article>`;
}

export function savingsView() {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <h1>Savings goals</h1>
  <p class="lede">Money with a job. We move $250 to the emergency fund on payday, before anything else gets spent.</p>
  <div class="cards"><article class="stat"><span>Saved across goals</span><strong class="good">${money(totalSaved)}</strong><small>${Math.round((totalSaved / totalTarget) * 100)}% of all targets</small></article>
  <article class="stat"><span>Emergency fund</span><strong>${money(state.goals[0].saved)}</strong><small>of ${money(state.goals[0].target)} target</small></article>
  <article class="stat"><span>This month's saving</span><strong>$250</strong><small>auto-transfer on 1 Nov</small></article></div>
  <div class="grid-2">${state.goals.map((g) => {
    const pct = Math.round((g.saved / g.target) * 100);
    return `<article class="panel"><h2>${esc(g.name)}</h2><p>${esc(g.note)}</p>
    <div class="budget-head"><strong>${money(g.saved)}</strong><span>of ${money(g.target)} · ${pct}%</span></div>${progressBar(pct, "ok")}
    <form class="contribute" data-goal="${esc(g.name)}"><label>Add to this goal ($) <input type="number" name="amount" min="1" step="1" value="50" required></label><button class="btn primary" type="submit">Add savings</button></form></article>`;
  }).join("")}</div>`;
}

export function reportsView() {
  const byCat = spendingByCategory().filter((c) => c.spent > 0).sort((a, b) => b.spent - a.spent);
  const top = byCat[0];
  const avg = Math.round(MONTHLY_TREND.reduce((s, m) => s + m.spending, 0) / MONTHLY_TREND.length);
  return `
  <h1>Reports</h1>
  <p class="lede">Six months of the household's money, in two pictures. November is the cheapest month since June.</p>
  <div class="grid-2">
    <article class="panel"><h2>Spending by category — November</h2>${donutChart(byCat.map((c) => ({ label: c.category, value: c.spent })), 260)}</article>
    <article class="panel"><h2>Income vs spending — Jun to Nov</h2>${trendChart(MONTHLY_TREND)}
    <p class="hint">Average monthly spending over six months: <strong>${money(avg)}</strong>. August spiked to ${money(5120)} — the car repair and the school term starting in the same week.</p></article>
  </div>
  <article class="panel"><h2>What the numbers say</h2>
  <ul class="insights">
    <li><strong>${esc(top.category)}</strong> is the biggest cost at ${money(top.spent)} — rent, which never moves. The next biggest, groceries at ${money(byCat[1].spent)}, is where we can actually save.</li>
    <li>We kept <strong>${money(balance())}</strong> of November's income — a ${Math.round((balance() / totalIncome()) * 100)}% savings rate, our best this year.</li>
    <li>Dining out is ${money(260 - spendingByCategory().find((c) => c.category === "Dining Out").spent)} under budget. Friday jollof night at home is doing the work.</li>
    <li>Transport is only ${money(spendingByCategory().find((c) => c.category === "Transport").spent)} against a ${money(380)} budget — working from home two days a week paid off.</li>
  </ul></article>`;
}

export function notFoundView() {
  return `<h1>That page isn't in the budget</h1><p class="lede">Try the dashboard — everything lives there or one click away.</p><p><a class="btn primary" href="#dashboard">Back to dashboard</a></p>`;
}
