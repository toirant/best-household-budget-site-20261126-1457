// data.js — seeded figures for the Okafor household, November 2026.
// Every number here is the demo household's own bookkeeping, written for this site.
// All amounts are US dollars.

export const HOUSEHOLD = {
  name: "The Okafor Household",
  members: ["Ada Okafor", "Chidi Okafor", "Mum (Ngozi)"],
  month: "November 2026",
  currency: "$",
};

export const INCOME = [
  { source: "Ada — salary (teaching)", amount: 3200, day: 1 },
  { source: "Chidi — salary (logistics)", amount: 2000, day: 1 },
  { source: "Chidi — weekend deliveries", amount: 840, day: 15 },
  { source: "Ada — tutoring, two evenings", amount: 360, day: 22 },
];

export const CATEGORIES = [
  "Housing",
  "Groceries",
  "Transport",
  "Utilities",
  "Dining Out",
  "Entertainment",
  "Health",
  "Shopping",
  "Other",
];

export const BUDGETS = [
  { category: "Housing", limit: 1850 },
  { category: "Groceries", limit: 720 },
  { category: "Transport", limit: 380 },
  { category: "Utilities", limit: 340 },
  { category: "Dining Out", limit: 260 },
  { category: "Entertainment", limit: 180 },
  { category: "Health", limit: 220 },
  { category: "Shopping", limit: 300 },
  { category: "Other", limit: 150 },
];

export const BILLS = [
  { name: "Rent — 2-bed flat, Ikeja", amount: 1800, dueDay: 1, autopay: true, paid: true },
  { name: "Electricity (EKEDC)", amount: 148, dueDay: 5, autopay: true, paid: true },
  { name: "Internet — fibre 100 Mbps", amount: 79, dueDay: 8, autopay: true, paid: true },
  { name: "Water & waste", amount: 62, dueDay: 10, autopay: false, paid: true },
  { name: "Car insurance", amount: 132, dueDay: 12, autopay: true, paid: true },
  { name: "Mobile — two lines", amount: 96, dueDay: 15, autopay: true, paid: true },
  { name: "Gym — family plan", amount: 45, dueDay: 18, autopay: false, paid: false },
  { name: "Streaming (2 services)", amount: 27, dueDay: 21, autopay: true, paid: false },
  { name: "School fees — term instalment", amount: 410, dueDay: 25, autopay: false, paid: false },
];

export const SAVINGS_GOALS = [
  { name: "Emergency fund", target: 10000, saved: 6250, note: "6 months of essentials, kept in a separate account." },
  { name: "December holiday trip", target: 2500, saved: 1420, note: "Flights and a week by the coast for the three of us." },
  { name: "Replace the old car", target: 12000, saved: 3850, note: "$250 a month, plus any delivery overtime." },
];

export const MONTHLY_TREND = [
  { month: "Jun", income: 5980, spending: 4210 },
  { month: "Jul", income: 6120, spending: 4480 },
  { month: "Aug", income: 6400, spending: 5120 },
  { month: "Sep", income: 6210, spending: 4390 },
  { month: "Oct", income: 6400, spending: 4655 },
  { month: "Nov", income: 6400, spending: 3589 },
];

export const TRANSACTIONS = [
  { id: 1, date: "2026-11-01", description: "Ada — salary (teaching)", category: "Income", amount: 3200, type: "income" },
  { id: 2, date: "2026-11-01", description: "Chidi — salary (logistics)", category: "Income", amount: 2000, type: "income" },
  { id: 3, date: "2026-11-01", description: "Rent — 2-bed flat, Ikeja", category: "Housing", amount: -1800, type: "expense" },
  { id: 4, date: "2026-11-02", description: "Shoprite — weekly groceries", category: "Groceries", amount: -186, type: "expense" },
  { id: 5, date: "2026-11-03", description: "Fuel — Chidi's car", category: "Transport", amount: -64, type: "expense" },
  { id: 6, date: "2026-11-05", description: "Electricity (EKEDC)", category: "Utilities", amount: -148, type: "expense" },
  { id: 7, date: "2026-11-06", description: "Mum's pharmacy — blood pressure meds", category: "Health", amount: -58, type: "expense" },
  { id: 8, date: "2026-11-08", description: "Internet — fibre 100 Mbps", category: "Utilities", amount: -79, type: "expense" },
  { id: 9, date: "2026-11-09", description: "Market run — yams, peppers, fish", category: "Groceries", amount: -142, type: "expense" },
  { id: 10, date: "2026-11-11", description: "Family dinner out — birthdays", category: "Dining Out", amount: -96, type: "expense" },
  { id: 11, date: "2026-11-12", description: "Car insurance", category: "Transport", amount: -132, type: "expense" },
  { id: 12, date: "2026-11-14", description: "Cinema — two tickets + popcorn", category: "Entertainment", amount: -41, type: "expense" },
  { id: 13, date: "2026-11-15", description: "Chidi — weekend deliveries", category: "Income", amount: 840, type: "income" },
  { id: 14, date: "2026-11-16", description: "Shoprite — weekly groceries", category: "Groceries", amount: -174, type: "expense" },
  { id: 15, date: "2026-11-17", description: "New school shoes for the kids", category: "Shopping", amount: -88, type: "expense" },
  { id: 16, date: "2026-11-19", description: "Dentist check-up — Ada", category: "Health", amount: -75, type: "expense" },
  { id: 17, date: "2026-11-21", description: "Takeaway — Friday jollof night", category: "Dining Out", amount: -54, type: "expense" },
  { id: 18, date: "2026-11-22", description: "Ada — tutoring, two evenings", category: "Income", amount: 360, type: "income" },
  { id: 19, date: "2026-11-23", description: "Bus fares & ride-hailing", category: "Transport", amount: -47, type: "expense" },
  { id: 20, date: "2026-11-24", description: "Streaming — two services", category: "Entertainment", amount: -27, type: "expense" },
  { id: 21, date: "2026-11-26", description: "Market run — rice, oil, tomatoes", category: "Groceries", amount: -128, type: "expense" },
  { id: 22, date: "2026-11-27", description: "Transfer to emergency fund", category: "Other", amount: -250, type: "expense" },
];
