// Seed data for GYMFLOW PRO. Hydrates localStorage on first run so every
// screen has realistic content to render.

export const SETTINGS = {
  gymName: "GYMFLOW PRO",
  currency: "USD",
  location: "Downtown Flagship",
  email: "front-desk@gymflow.pro",
  phone: "+1 202 555 0100",
}

// Subscription plans. `duration` is in months (custom = flexible).
export const PLANS = [
  { id: "monthly", name: "Monthly", price: 39, duration: 1, color: "#6B7280" },
  { id: "quarterly", name: "Quarterly", price: 105, duration: 3, color: "#0EA5E9" },
  { id: "semi", name: "Semi-Annual", price: 195, duration: 6, color: "#8B5CF6" },
  { id: "annual", name: "Annual", price: 348, duration: 12, color: "#16A34A" },
  { id: "custom", name: "Custom", price: 0, duration: 0, color: "#F59E0B" },
]

export const PRODUCT_CATEGORIES = [
  { id: "supplements", name: "Supplements", emoji: "💪" },
  { id: "drinks", name: "Drinks", emoji: "🥤" },
  { id: "snacks", name: "Snacks", emoji: "🍫" },
  { id: "accessories", name: "Accessories", emoji: "🎒" },
]

export function planById(id) {
  return PLANS.find((p) => p.id === id) || PLANS[0]
}

// Returns an ISO datetime offset from now by a number of days (noon-anchored).
function iso(daysFromNow) {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setDate(d.getDate() + daysFromNow)
  return d.toISOString()
}

export function seedMembers() {
  return [
    { id: "m1", name: "Youcef Benali", phone: "+213 555 01 43 22", email: "youcef.benali@example.dz", plan: "annual", start: iso(-120), end: iso(245), status: "active", visits: 84, notes: "Préfère les séances matinales." },
    { id: "m2", name: "Amira Boudjelal", phone: "+213 555 01 12 87", email: "amira.boudjelal@example.dz", plan: "quarterly", start: iso(-58), end: iso(32), status: "active", visits: 41, notes: "" },
    { id: "m3", name: "Karim Meziani", phone: "+213 555 01 90 34", email: "karim.meziani@example.dz", plan: "monthly", start: iso(-24), end: iso(6), status: "expiring", visits: 12, notes: "Relancer pour le renouvellement." },
    { id: "m4", name: "Sabrina Hadj Ahmed", phone: "+213 555 01 77 56", email: "sabrina.hadj@example.dz", plan: "semi", start: iso(-95), end: iso(85), status: "active", visits: 63, notes: "" },
    { id: "m5", name: "Amine Cherif", phone: "+213 555 01 58 10", email: "amine.cherif@example.dz", plan: "monthly", start: iso(-12), end: iso(18), status: "active", visits: 9, notes: "" },
    { id: "m6", name: "Nadia Khelifi", phone: "+213 555 01 31 99", email: "nadia.khelifi@example.dz", plan: "annual", start: iso(-210), end: iso(-5), status: "suspended", visits: 158, notes: "Membre fidèle depuis l'année dernière." },
    { id: "m7", name: "Bilal Ouahrani", phone: "+213 555 01 44 72", email: "bilal.ouahrani@example.dz", plan: "quarterly", start: iso(-70), end: iso(20), status: "active", visits: 33, notes: "" },
    { id: "m8", name: "Fatima Zahra Larbi", phone: "+213 555 01 69 45", email: "fatima.larbi@example.dz", plan: "monthly", start: iso(-40), end: iso(-10), status: "suspended", visits: 21, notes: "Paiement en attente." },
    { id: "m9", name: "Riad Boukhalfa", phone: "+213 555 01 85 63", email: "riad.boukhalfa@example.dz", plan: "annual", start: iso(-150), end: iso(215), status: "active", visits: 102, notes: "" },
    { id: "m10", name: "Meriem Saidani", phone: "+213 555 01 23 18", email: "meriem.saidani@example.dz", plan: "semi", start: iso(-30), end: iso(150), status: "active", visits: 19, notes: "" },
    { id: "m11", name: "Houssem Benkaci", phone: "+213 555 01 96 07", email: "houssem.benkaci@example.dz", plan: "monthly", start: iso(-5), end: iso(25), status: "active", visits: 4, notes: "Nouvelle inscription." },
    { id: "m12", name: "Asma Rahmani", phone: "+213 555 01 50 29", email: "asma.rahmani@example.dz", plan: "quarterly", start: iso(-85), end: iso(5), status: "expiring", visits: 47, notes: "" },
  ]
}

export function seedProducts() {
  return [
    { id: "p1", name: "Whey Protein 2kg", cat: "supplements", emoji: "🥛", price: 59, cost: 38, stock: 24, min: 8, supplier: "NutriCore" },
    { id: "p2", name: "Creatine 300g", cat: "supplements", emoji: "⚗️", price: 29, cost: 17, stock: 31, min: 10, supplier: "NutriCore" },
    { id: "p3", name: "Pre-Workout 400g", cat: "supplements", emoji: "⚡", price: 34, cost: 21, stock: 6, min: 8, supplier: "PeakLabs" },
    { id: "p4", name: "BCAA 250g", cat: "supplements", emoji: "💊", price: 25, cost: 14, stock: 18, min: 6, supplier: "PeakLabs" },
    { id: "p5", name: "Spring Water 500ml", cat: "drinks", emoji: "💧", price: 2, cost: 1, stock: 140, min: 40, supplier: "AquaPure" },
    { id: "p6", name: "Energy Drink 250ml", cat: "drinks", emoji: "🥤", price: 4, cost: 2, stock: 72, min: 24, supplier: "VoltBev" },
    { id: "p7", name: "Protein Shake RTD", cat: "drinks", emoji: "🥛", price: 5, cost: 3, stock: 5, min: 12, supplier: "NutriCore" },
    { id: "p8", name: "Protein Bar", cat: "snacks", emoji: "🍫", price: 3, cost: 1.5, stock: 60, min: 20, supplier: "FitSnacks" },
    { id: "p9", name: "Mixed Nuts Pack", cat: "snacks", emoji: "🥜", price: 4, cost: 2, stock: 28, min: 10, supplier: "FitSnacks" },
    { id: "p10", name: "Shaker Bottle", cat: "accessories", emoji: "🥤", price: 12, cost: 6, stock: 22, min: 8, supplier: "GearUp" },
    { id: "p11", name: "Lifting Straps", cat: "accessories", emoji: "🧷", price: 15, cost: 7, stock: 14, min: 6, supplier: "GearUp" },
    { id: "p12", name: "Gym Towel", cat: "accessories", emoji: "🧻", price: 9, cost: 4, stock: 3, min: 10, supplier: "GearUp" },
  ]
}

// Deterministic sales history across the last 45 days so revenue charts and
// KPIs look alive on first load.
export function seedOrders(products) {
  const catalog = products && products.length ? products : seedProducts()
  const orders = []
  let counter = 1

  for (let d = 44; d >= 0; d--) {
    const dailyCount = 2 + ((d * 7) % 4)
    for (let i = 0; i < dailyCount; i++) {
      const product = catalog[(d + i * 3) % catalog.length]
      const qty = 1 + ((d + i) % 3)
      const total = Number((product.price * qty).toFixed(2))
      orders.push({
        id: "o" + counter,
        date: iso(-d),
        items: [{ id: product.id, name: product.name, emoji: product.emoji, price: product.price, qty }],
        subtotal: total,
        total,
        payment: i % 2 === 0 ? "cash" : "card",
      })
      counter += 1
    }
  }

  return orders
}


// Operating expense categories for the finance breakdown donut (Step 12).
export const EXPENSE_CATEGORIES = [
  { id: "rent", name: "Rent", color: "#6B7280" },
  { id: "payroll", name: "Payroll", color: "#0EA5E9" },
  { id: "utilities", name: "Utilities", color: "#8B5CF6" },
  { id: "equipment", name: "Equipment", color: "#F59E0B" },
  { id: "marketing", name: "Marketing", color: "#EC4899" },
  { id: "maintenance", name: "Maintenance", color: "#16A34A" },
]

// Seed operating expenses spread across the last few weeks.
export function seedExpenses() {
  return [
    { id: "x1", category: "rent", label: "Studio lease", amount: 4200, date: iso(-26) },
    { id: "x2", category: "payroll", label: "Trainer payroll", amount: 8600, date: iso(-25) },
    { id: "x3", category: "utilities", label: "Electricity & water", amount: 740, date: iso(-21) },
    { id: "x4", category: "marketing", label: "Instagram ad campaign", amount: 520, date: iso(-18) },
    { id: "x5", category: "equipment", label: "Dumbbell set restock", amount: 1280, date: iso(-12) },
    { id: "x6", category: "maintenance", label: "AC servicing", amount: 310, date: iso(-9) },
    { id: "x7", category: "utilities", label: "Internet & phone", amount: 180, date: iso(-6) },
    { id: "x8", category: "marketing", label: "Referral rewards", amount: 240, date: iso(-3) },
    { id: "x9", category: "equipment", label: "Yoga mats", amount: 360, date: iso(-1) },
  ]
}
