// main.js — wiring: hash routing, form handling, and every button's behaviour.
// The site is one page; each section is a hash route reached from the nav links.

import { state, addTransaction, deleteTransaction, updateTransaction, toggleBill, contributeToGoal, resetAll } from "./store.js";
import { dashboardView, transactionsView, budgetsView, billsView, savingsView, reportsView, notFoundView } from "./views.js";

const viewEl = document.getElementById("view");
const navLinks = [...document.querySelectorAll(".nav-link")];
let txFilter = "All";

const ROUTES = {
  dashboard: dashboardView,
  transactions: () => transactionsView(txFilter),
  budgets: budgetsView,
  bills: billsView,
  savings: savingsView,
  reports: reportsView,
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, "") || "dashboard";
  return ROUTES[hash] ? hash : "missing";
}

function render() {
  const route = currentRoute();
  viewEl.innerHTML = route === "missing" ? notFoundView() : ROUTES[route]();
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + route));
  wireView(route);
  window.scrollTo(0, 0);
}

function wireView(route) {
  if (route === "transactions") {
    const form = document.getElementById("add-tx");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get("amount"));
      const description = String(data.get("description")).trim();
      if (!description || !(amount > 0)) return;
      addTransaction({
        date: String(data.get("date")) || "2026-11-29",
        description,
        category: String(data.get("category")),
        amount,
        type: String(data.get("type")),
      });
      document.getElementById("add-msg").textContent = `Added “${description}” — ${amount ? "$" + amount.toFixed(2) : ""}. Totals updated everywhere.`;
      form.reset();
      form.querySelector('[name="date"]').value = "2026-11-29";
      render();
    });
    document.getElementById("tx-filter").addEventListener("change", (e) => {
      txFilter = e.target.value;
      render();
    });
    viewEl.querySelectorAll("[data-del]").forEach((btn) =>
      btn.addEventListener("click", () => {
        if (window.confirm("Delete this transaction?")) {
          deleteTransaction(Number(btn.dataset.del));
          render();
        }
      })
    );
    viewEl.querySelectorAll("[data-edit]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const tx = state.transactions.find((t) => t.id === Number(btn.dataset.edit));
        if (!tx) return;
        const next = window.prompt("Edit the amount ($):", String(Math.abs(tx.amount)));
        if (next === null) return;
        const amount = Number(next);
        if (amount > 0) {
          updateTransaction(tx.id, { amount });
          render();
        }
      })
    );
  }
  if (route === "bills") {
    viewEl.querySelectorAll("[data-bill]").forEach((btn) =>
      btn.addEventListener("click", () => {
        toggleBill(btn.dataset.bill);
        render();
      })
    );
  }
  if (route === "savings") {
    viewEl.querySelectorAll(".contribute").forEach((form) =>
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const amount = Number(new FormData(form).get("amount"));
        if (amount > 0) {
          contributeToGoal(form.dataset.goal, amount);
          render();
        }
      })
    );
  }
}

document.getElementById("reset-demo").addEventListener("click", () => {
  if (window.confirm("Reset the demo to the original November figures?")) {
    resetAll();
    txFilter = "All";
    render();
  }
});

window.addEventListener("hashchange", render);
render();
