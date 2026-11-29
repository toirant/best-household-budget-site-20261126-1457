// store.js — the household's state: seeded figures, totals, and edits.
// State lives in memory from the seeded data; a copy is kept in localStorage
// when the browser allows it, but the site always works from the seed alone.

import { TRANSACTIONS, BUDGETS, BILLS, SAVINGS_GOALS, INCOME } from "./data.js";

const STORAGE_KEY = "homeledger-nov-2026";

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function freshState() {
  return {
    transactions: clone(TRANSACTIONS),
    budgets: clone(BUDGETS),
    bills: clone(BILLS),
    goals: clone(SAVINGS_GOALS),
    income: clone(INCOME),
    nextId: Math.max(...TRANSACTIONS.map((t) => t.id)) + 1,
  };
}

export const state = loadSaved() || freshState();

export function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Private mode or no storage: the in-memory state still works.
  }
}

export function resetAll() {
  const fresh = freshState();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.bills = fresh.bills;
  state.goals = fresh.goals;
  state.income = fresh.income;
  state.nextId = fresh.nextId;
  save();
}

export function totalIncome() {
  return state.transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totalSpending() {
  return state.transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum - t.amount, 0);
}

export function balance() {
  return totalIncome() - totalSpending();
}

export function spentByCategory(category) {
  return state.transactions
    .filter((t) => t.type === "expense" && t.category === category)
    .reduce((sum, t) => sum - t.amount, 0);
}

export function spendingByCategory() {
  return state.budgets.map((b) => ({
    category: b.category,
    spent: spentByCategory(b.category),
    limit: b.limit,
  }));
}

export function budgetTotal() {
  return state.budgets.reduce((sum, b) => sum + b.limit, 0);
}

export function upcomingBills() {
  return state.bills.filter((b) => !b.paid);
}

export function unpaidBillsTotal() {
  return upcomingBills().reduce((sum, b) => sum + b.amount, 0);
}

export function addTransaction({ date, description, category, amount, type }) {
  const tx = {
    id: state.nextId++,
    date,
    description,
    category,
    amount: type === "expense" ? -Math.abs(amount) : Math.abs(amount),
    type,
  };
  state.transactions.push(tx);
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : b.id - a.id));
  save();
  return tx;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save();
}

export function updateTransaction(id, patch) {
  const tx = state.transactions.find((t) => t.id === id);
  if (!tx) return;
  Object.assign(tx, patch);
  if (patch.amount !== undefined) {
    tx.amount = tx.type === "expense" ? -Math.abs(patch.amount) : Math.abs(patch.amount);
  }
  save();
}

export function toggleBill(name) {
  const bill = state.bills.find((b) => b.name === name);
  if (bill) {
    bill.paid = !bill.paid;
    save();
  }
}

export function contributeToGoal(name, amount) {
  const goal = state.goals.find((g) => g.name === name);
  if (goal && amount > 0) {
    goal.saved = Math.min(goal.target, goal.saved + amount);
    save();
  }
}

export function money(n) {
  const sign = n < 0 ? "-" : "";
  return sign + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

export function moneyCents(n) {
  const sign = n < 0 ? "-" : "";
  return sign + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
