/* Hearth & Ledger — seed data. One job: the household's starting numbers.
   The Marlowe family (two adults, two kids, rented three-bedroom house) with
   a realistic November 2026 month, so every page opens with real figures. */
export const CATEGORIES = [
  { name: 'Housing', color: '#1d4d3b' },
  { name: 'Groceries', color: '#2e7d5b' },
  { name: 'Utilities', color: '#e8a33d' },
  { name: 'Transport', color: '#3f7d8c' },
  { name: 'Dining Out', color: '#c4553b' },
  { name: 'Kids & School', color: '#7a5ea3' },
  { name: 'Health', color: '#b06a8a' },
  { name: 'Entertainment', color: '#8a6d3b' },
  { name: 'Household', color: '#5f6f66' },
  { name: 'Other', color: '#9aa5a0' },
];

export const MONTHS = ['2026-09', '2026-10', '2026-11'];

export const DEFAULT_BUDGETS = {
  Housing: 1450,
  Groceries: 620,
  Utilities: 210,
  Transport: 340,
  'Dining Out': 180,
  'Kids & School': 260,
  Health: 150,
  Entertainment: 120,
  Household: 140,
  Other: 80,
};

export const DEFAULT_INCOME = { primary: 3850, secondary: 2000, other: 0 };

export const DEFAULT_GOALS = [
  { id: 'g-emergency', name: 'Emergency fund — 3 months of rent', target: 4350, saved: 2980, deadline: '2027-03-31', note: 'One month of rent set aside each quarter.' },
  { id: 'g-summer', name: 'Summer road trip to the lake', target: 1200, saved: 640, deadline: '2027-06-15', note: 'Cabin, gas, and ice cream money for four.' },
  { id: 'g-bike', name: 'Maya’s first bike', target: 320, saved: 285, deadline: '2026-12-20', note: 'Almost there — birthday is December 20.' },
  { id: 'g-roof', name: 'New water heater fund', target: 950, saved: 150, deadline: '2027-02-28', note: 'The old one rattles every morning.' },
];

/* Bills still to land, with the day they fall due. The planner's "today" is
   26 November 2026 — the last day the sample month has transactions for —
   so "due in N days" is computed from that fixed date, never from the
   visitor's clock, and stays the same on every machine. */
export const SAMPLE_TODAY = '2026-11-26';

export const UPCOMING_BILLS = [
  { name: 'Electric bill (estimated)', amount: 98.0, due: '2026-11-28', recurring: 'Monthly' },
  { name: 'Water heater service', amount: 75.0, due: '2026-11-29', recurring: 'One-off' },
  { name: 'Streaming — family plan', amount: 15.99, due: '2026-11-30', recurring: 'Monthly' },
  { name: 'School trip deposit — Leo', amount: 40.0, due: '2026-12-02', recurring: 'One-off' },
];

/* Spending history for the trend chart (Sep–Nov 2026). */
export const MONTHLY_HISTORY = [
  { month: '2026-09', income: 5850, spent: 3340 },
  { month: '2026-10', income: 5850, spent: 3612 },
  { month: '2026-11', income: 5850, spent: 0 }, // filled in live from transactions
];

const SEP = '2026-09';
export const SEP_TRANSACTIONS = [
  { id: 's01', date: `${SEP}-01`, desc: 'Rent — Maple Street house', category: 'Housing', amount: 1450, type: 'expense' },
  { id: 's02', date: `${SEP}-01`, desc: 'Paycheck — Daniel (teacher)', category: 'Other', amount: 3850, type: 'income' },
  { id: 's03', date: `${SEP}-02`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 138.40, type: 'expense' },
  { id: 's04', date: `${SEP}-03`, desc: 'Electric bill — City Power', category: 'Utilities', amount: 91.20, type: 'expense' },
  { id: 's05', date: `${SEP}-04`, desc: 'School lunch money — Maya & Leo', category: 'Kids & School', amount: 60, type: 'expense' },
  { id: 's06', date: `${SEP}-05`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 46.80, type: 'expense' },
  { id: 's07', date: `${SEP}-06`, desc: 'Pizza night — Tony’s', category: 'Dining Out', amount: 36.75, type: 'expense' },
  { id: 's08', date: `${SEP}-07`, desc: 'Pharmacy — Maya’s allergy tablets', category: 'Health', amount: 18.50, type: 'expense' },
  { id: 's09', date: `${SEP}-08`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 121.30, type: 'expense' },
  { id: 's10', date: `${SEP}-09`, desc: 'Water bill', category: 'Utilities', amount: 52.10, type: 'expense' },
  { id: 's11', date: `${SEP}-10`, desc: 'Bus passes — Daniel & Priya', category: 'Transport', amount: 85, type: 'expense' },
  { id: 's12', date: `${SEP}-11`, desc: 'Paycheck — Priya (nurse, part-time)', category: 'Other', amount: 2000, type: 'income' },
  { id: 's13', date: `${SEP}-12`, desc: 'Kids’ shoes — Leo outgrew his', category: 'Kids & School', amount: 68.40, type: 'expense' },
  { id: 's14', date: `${SEP}-13`, desc: 'Movie night — streaming rental', category: 'Entertainment', amount: 12.99, type: 'expense' },
  { id: 's15', date: `${SEP}-14`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 149.60, type: 'expense' },
  { id: 's16', date: `${SEP}-15`, desc: 'Internet — Fiber 200', category: 'Utilities', amount: 59.99, type: 'expense' },
  { id: 's17', date: `${SEP}-16`, desc: 'Car insurance — monthly', category: 'Transport', amount: 118.40, type: 'expense' },
  { id: 's18', date: `${SEP}-17`, desc: 'Birthday gift — Leo’s friend', category: 'Other', amount: 32, type: 'expense' },
  { id: 's19', date: `${SEP}-18`, desc: 'Dentist check-up — Leo', category: 'Health', amount: 58, type: 'expense' },
  { id: 's20', date: `${SEP}-19`, desc: 'Takeout — Thai place', category: 'Dining Out', amount: 39.90, type: 'expense' },
  { id: 's21', date: `${SEP}-20`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 129.75, type: 'expense' },
  { id: 's22', date: `${SEP}-21`, desc: 'Laundry detergent & cleaning', category: 'Household', amount: 29.40, type: 'expense' },
  { id: 's23', date: `${SEP}-22`, desc: 'Soccer fees — Maya, autumn league', category: 'Kids & School', amount: 85, type: 'expense' },
  { id: 's24', date: `${SEP}-23`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 49.60, type: 'expense' },
  { id: 's25', date: `${SEP}-24`, desc: 'Library fine + new board game', category: 'Entertainment', amount: 24.95, type: 'expense' },
  { id: 's26', date: `${SEP}-25`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 88.20, type: 'expense' },
  { id: 's27', date: `${SEP}-27`, desc: 'School fundraiser — bake sale', category: 'Other', amount: 25, type: 'expense' },
  { id: 's28', date: `${SEP}-28`, desc: 'Haircuts — Maya & Leo', category: 'Health', amount: 48, type: 'expense' },
  { id: 's29', date: `${SEP}-29`, desc: 'Takeout — sushi night', category: 'Dining Out', amount: 44.50, type: 'expense' },
  { id: 's30', date: `${SEP}-30`, desc: 'Winter coats — Maya & Leo', category: 'Kids & School', amount: 176.27, type: 'expense' },
];

const OCT = '2026-10';
export const OCT_TRANSACTIONS = [
  { id: 'o01', date: `${OCT}-01`, desc: 'Rent — Maple Street house', category: 'Housing', amount: 1450, type: 'expense' },
  { id: 'o02', date: `${OCT}-01`, desc: 'Paycheck — Daniel (teacher)', category: 'Other', amount: 3850, type: 'income' },
  { id: 'o03', date: `${OCT}-02`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 151.20, type: 'expense' },
  { id: 'o04', date: `${OCT}-03`, desc: 'Electric bill — City Power', category: 'Utilities', amount: 98.75, type: 'expense' },
  { id: 'o05', date: `${OCT}-04`, desc: 'School lunch money — Maya & Leo', category: 'Kids & School', amount: 60, type: 'expense' },
  { id: 'o06', date: `${OCT}-05`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 51.30, type: 'expense' },
  { id: 'o07', date: `${OCT}-06`, desc: 'Pizza night — Tony’s', category: 'Dining Out', amount: 41.20, type: 'expense' },
  { id: 'o08', date: `${OCT}-07`, desc: 'Pharmacy — flu shots', category: 'Health', amount: 62, type: 'expense' },
  { id: 'o09', date: `${OCT}-08`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 134.80, type: 'expense' },
  { id: 'o10', date: `${OCT}-09`, desc: 'Water bill', category: 'Utilities', amount: 56.45, type: 'expense' },
  { id: 'o11', date: `${OCT}-10`, desc: 'Bus passes — Daniel & Priya', category: 'Transport', amount: 85, type: 'expense' },
  { id: 'o12', date: `${OCT}-11`, desc: 'Paycheck — Priya (nurse, part-time)', category: 'Other', amount: 2000, type: 'income' },
  { id: 'o13', date: `${OCT}-12`, desc: 'Winter boots — Leo', category: 'Kids & School', amount: 89.95, type: 'expense' },
  { id: 'o14', date: `${OCT}-13`, desc: 'Movie night — streaming rental', category: 'Entertainment', amount: 14.99, type: 'expense' },
  { id: 'o15', date: `${OCT}-14`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 161.45, type: 'expense' },
  { id: 'o16', date: `${OCT}-15`, desc: 'Internet — Fiber 200', category: 'Utilities', amount: 59.99, type: 'expense' },
  { id: 'o17', date: `${OCT}-16`, desc: 'Car insurance — monthly', category: 'Transport', amount: 118.40, type: 'expense' },
  { id: 'o18', date: `${OCT}-17`, desc: 'Birthday gift — Daniel’s mum', category: 'Other', amount: 55, type: 'expense' },
  { id: 'o19', date: `${OCT}-18`, desc: 'Dentist check-up — Priya', category: 'Health', amount: 72, type: 'expense' },
  { id: 'o20', date: `${OCT}-19`, desc: 'Takeout — Thai place', category: 'Dining Out', amount: 47.60, type: 'expense' },
  { id: 'o21', date: `${OCT}-20`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 142.10, type: 'expense' },
  { id: 'o22', date: `${OCT}-21`, desc: 'Laundry detergent & cleaning', category: 'Household', amount: 41.25, type: 'expense' },
  { id: 'o23', date: `${OCT}-22`, desc: 'Soccer fees — Leo, winter league', category: 'Kids & School', amount: 90, type: 'expense' },
  { id: 'o24', date: `${OCT}-23`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 54.80, type: 'expense' },
  { id: 'o25', date: `${OCT}-24`, desc: 'Streaming rental + popcorn', category: 'Entertainment', amount: 31.50, type: 'expense' },
  { id: 'o26', date: `${OCT}-25`, desc: 'Halloween costumes — Maya & Leo', category: 'Kids & School', amount: 68.40, type: 'expense' },
  { id: 'o27', date: `${OCT}-26`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 104.30, type: 'expense' },
  { id: 'o28', date: `${OCT}-27`, desc: 'School photos — Maya & Leo', category: 'Kids & School', amount: 35, type: 'expense' },
  { id: 'o29', date: `${OCT}-28`, desc: 'Haircuts — whole family', category: 'Health', amount: 64, type: 'expense' },
  { id: 'o30', date: `${OCT}-29`, desc: 'Takeout — Thai place', category: 'Dining Out', amount: 46.25, type: 'expense' },
  { id: 'o31', date: `${OCT}-30`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 97.85, type: 'expense' },
  { id: 'o32', date: `${OCT}-31`, desc: 'Halloween candy + pumpkins', category: 'Household', amount: 26.47, type: 'expense' },
];

const NOV = '2026-11';
export const SEED_TRANSACTIONS = [
  { id: 't01', date: `${NOV}-01`, desc: 'Rent — Maple Street house', category: 'Housing', amount: 1450, type: 'expense' },
  { id: 't02', date: `${NOV}-01`, desc: 'Paycheck — Daniel (teacher)', category: 'Other', amount: 3850, type: 'income' },
  { id: 't03', date: `${NOV}-02`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 142.60, type: 'expense' },
  { id: 't04', date: `${NOV}-03`, desc: 'Electric bill — City Power', category: 'Utilities', amount: 96.40, type: 'expense' },
  { id: 't05', date: `${NOV}-04`, desc: 'School lunch money — Maya & Leo', category: 'Kids & School', amount: 60, type: 'expense' },
  { id: 't06', date: `${NOV}-05`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 48.20, type: 'expense' },
  { id: 't07', date: `${NOV}-06`, desc: 'Pizza night — Tony’s', category: 'Dining Out', amount: 38.50, type: 'expense' },
  { id: 't08', date: `${NOV}-07`, desc: 'Pharmacy — Leo’s inhaler refill', category: 'Health', amount: 24.99, type: 'expense' },
  { id: 't09', date: `${NOV}-08`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 128.15, type: 'expense' },
  { id: 't10', date: `${NOV}-09`, desc: 'Water bill', category: 'Utilities', amount: 54.30, type: 'expense' },
  { id: 't11', date: `${NOV}-10`, desc: 'Bus passes — Daniel & Priya', category: 'Transport', amount: 85, type: 'expense' },
  { id: 't12', date: `${NOV}-11`, desc: 'Paycheck — Priya (nurse, part-time)', category: 'Other', amount: 2000, type: 'income' },
  { id: 't13', date: `${NOV}-12`, desc: 'Kids’ shoes — Maya outgrew hers again', category: 'Kids & School', amount: 74.95, type: 'expense' },
  { id: 't14', date: `${NOV}-13`, desc: 'Movie night — streaming rental', category: 'Entertainment', amount: 12.99, type: 'expense' },
  { id: 't15', date: `${NOV}-14`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 156.80, type: 'expense' },
  { id: 't16', date: `${NOV}-15`, desc: 'Internet — Fiber 200', category: 'Utilities', amount: 59.99, type: 'expense' },
  { id: 't17', date: `${NOV}-16`, desc: 'Car insurance — monthly', category: 'Transport', amount: 118.40, type: 'expense' },
  { id: 't18', date: `${NOV}-17`, desc: 'Birthday gift — Grandma’s 70th', category: 'Other', amount: 45, type: 'expense' },
  { id: 't19', date: `${NOV}-18`, desc: 'Dentist check-up — Maya', category: 'Health', amount: 65, type: 'expense' },
  { id: 't20', date: `${NOV}-19`, desc: 'Takeout — Thai place, late shift', category: 'Dining Out', amount: 42.75, type: 'expense' },
  { id: 't21', date: `${NOV}-20`, desc: 'Weekly shop — GreenMart', category: 'Groceries', amount: 133.40, type: 'expense' },
  { id: 't22', date: `${NOV}-21`, desc: 'Laundry detergent & cleaning', category: 'Household', amount: 36.80, type: 'expense' },
  { id: 't23', date: `${NOV}-22`, desc: 'Soccer fees — Leo, winter league', category: 'Kids & School', amount: 90, type: 'expense' },
  { id: 't24', date: `${NOV}-23`, desc: 'Gas — Shell, family car', category: 'Transport', amount: 52.10, type: 'expense' },
  { id: 't25', date: `${NOV}-24`, desc: 'Library fine + new board game', category: 'Entertainment', amount: 28.40, type: 'expense' },
  { id: 't26', date: `${NOV}-25`, desc: 'Thanksgiving groceries — turkey & sides', category: 'Groceries', amount: 96.30, type: 'expense' },
];

export function seedState() {
  return {
    version: 1,
    month: '2026-11',
    income: { ...DEFAULT_INCOME },
    budgets: { ...DEFAULT_BUDGETS },
    transactions: [...SEP_TRANSACTIONS, ...OCT_TRANSACTIONS, ...SEED_TRANSACTIONS].map((t) => ({ ...t })),
    goals: DEFAULT_GOALS.map((g) => ({ ...g })),
    bills: UPCOMING_BILLS.map((b) => ({ ...b })),
  };
}
