// Aggregation helpers that turn raw members / products / orders into the
// chart-ready series and summaries the dashboard renders.
import { PRODUCT_CATEGORIES } from "./mockData"

const MS_DAY = 86400000
// Member count per subscription plan (for the distribution donut).
export function planDistribution(members, plans) {
  const counts = {}
  members.forEach((m) => {
    counts[m.plan] = (counts[m.plan] || 0) + 1
  })
  return plans
    .map((p) => ({ id: p.id, name: p.name, value: counts[p.id] || 0, color: p.color }))
    .filter((entry) => entry.value > 0)
}

// Estimated monthly recurring revenue per plan (excludes suspended members).
export function planRevenueBreakdown(members, plans) {
  const active = {}
  members.forEach((m) => {
    if (m.status === "suspended") return
    active[m.plan] = (active[m.plan] || 0) + 1
  })
  return plans.map((p) => {
    const count = active[p.id] || 0
    const monthly = p.duration ? p.price / p.duration : p.price
    return {
      id: p.id,
      name: p.name,
      members: count,
      revenue: Math.round(monthly * count),
      color: p.color,
    }
  })
}
const CATEGORY_COLORS = {
  supplements: "var(--c1)",
  drinks: "var(--c2)",
  snacks: "var(--c4)",
  accessories: "var(--c5)",
}

function startOfDay(value) {
  const d = new Date(value)
  d.setHours(0, 0, 0, 0)
  return d
}

// Daily product-sales revenue across the last `days` days.
export function revenueByDay(orders, days = 14) {
  const today = startOfDay(new Date())
  const buckets = []
  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(today.getTime() - i * MS_DAY)
    buckets.push({
      key: day.toDateString(),
      label: day.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      revenue: 0,
    })
  }
  const index = new Map(buckets.map((b) => [b.key, b]))
  orders.forEach((o) => {
    const bucket = index.get(startOfDay(o.date).toDateString())
    if (bucket) bucket.revenue += o.total || 0
  })
  return buckets.map((b) => ({ label: b.label, revenue: Math.round(b.revenue) }))
}

// Cumulative member count at the end of each of the last `months` months.
export function membershipGrowth(members, months = 6) {
  const now = new Date()
  const buckets = []
  for (let i = months - 1; i >= 0; i--) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
    buckets.push({ date, label: date.toLocaleDateString("en-US", { month: "short" }) })
  }
  return buckets.map((b) => {
    const end = new Date(b.date.getFullYear(), b.date.getMonth() + 1, 1)
    const count = members.filter((m) => new Date(m.start) < end).length
    return { label: b.label, members: count }
  })
}

// Revenue share per product category (for the donut chart).
export function salesByCategory(orders, products) {
  const catOf = new Map(products.map((p) => [p.id, p.cat]))
  const totals = {}
  orders.forEach((o) => {
    const items = o.items || []
    items.forEach((it) => {
      const cat = catOf.get(it.id) || "other"
      totals[cat] = (totals[cat] || 0) + it.price * it.qty
    })
  })
  return PRODUCT_CATEGORIES.map((c) => ({
    name: c.name,
    value: Math.round(totals[c.id] || 0),
    color: CATEGORY_COLORS[c.id] || "var(--c6)",
  })).filter((entry) => entry.value > 0)
}

// Best-selling products by units sold.
export function topProducts(orders, products, limit = 6) {
  const infoOf = new Map(products.map((p) => [p.id, p]))
  const totals = new Map()
  orders.forEach((o) => {
    const items = o.items || []
    items.forEach((it) => {
      const prev = totals.get(it.id) || { qty: 0, revenue: 0 }
      prev.qty += it.qty
      prev.revenue += it.price * it.qty
      totals.set(it.id, prev)
    })
  })
  return Array.from(totals.entries())
    .map((entry) => {
      const id = entry[0]
      const agg = entry[1]
      const product = infoOf.get(id)
      return {
        id,
        name: product ? product.name : "Item",
        emoji: product ? product.emoji : "📦",
        qty: agg.qty,
        revenue: Math.round(agg.revenue),
      }
    })
    .sort((a, b) => b.qty - a.qty)
    .slice(0, limit)
}

// Merged recent-events list (sales + member sign-ups / expiries) for the feed.
export function recentActivity(orders, members, limit = 6) {
  const events = []
  orders.slice(0, 12).forEach((o) => {
    const first = o.items && o.items[0]
    events.push({
      id: "act-sale-" + o.id,
      type: "sale",
      title: first ? first.name : "POS sale",
      meta: o.total,
      date: o.date,
    })
  })
  members.forEach((m) => {
    events.push({
      id: "act-mem-" + m.id,
      type: m.status === "expiring" ? "expiring" : "member",
      title: m.name,
      meta: m.plan,
      date: m.start,
    })
  })
  return events
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit)
}

// Inventory roll-up for the stock dashboard KPIs.
export function inventoryStats(products) {
  return products.reduce(
    (acc, p) => {
      acc.skuCount += 1
      acc.totalUnits += p.stock
      acc.inventoryValue += p.stock * (p.cost || 0)
      acc.retailValue += p.stock * (p.price || 0)
      if (p.stock <= 0) acc.outCount += 1
      else if (p.stock <= p.min) acc.lowCount += 1
      return acc
    },
    { skuCount: 0, totalUnits: 0, inventoryValue: 0, retailValue: 0, lowCount: 0, outCount: 0 },
  )
}

// Inventory value (at cost) grouped by product category, for the donut chart.
export function stockByCategory(products, categories) {
  const byCat = {}
  products.forEach((p) => {
    byCat[p.cat] = (byCat[p.cat] || 0) + p.stock * (p.cost || 0)
  })
  return categories
    .map((c) => ({
      name: c.name,
      value: Math.round(byCat[c.id] || 0),
      color: CATEGORY_COLORS[c.id] || "var(--c6)",
    }))
    .filter((entry) => entry.value > 0)
}

// Items at or below their reorder threshold, most urgent first.
export function lowStockItems(products) {
  return products
    .filter((p) => p.stock <= p.min)
    .sort((a, b) => a.stock - b.stock)
}

// --- Finance & payments (Step 12) ---

// Monthly recurring revenue from active / expiring members (excludes suspended).
export function membershipMrr(members, plans) {
  const planOf = new Map(plans.map((p) => [p.id, p]))
  return Math.round(
    members.reduce((sum, m) => {
      if (m.status === "suspended") return sum
      const plan = planOf.get(m.plan)
      if (!plan) return sum
      const monthly = plan.duration ? plan.price / plan.duration : plan.price
      return sum + monthly
    }, 0),
  )
}

// High-level finance KPIs combining memberships, product sales and expenses.
export function financeSummary(orders, members, plans, expenses) {
  const posRevenue = Math.round(orders.reduce((sum, o) => sum + (o.total || 0), 0))
  const membershipRevenue = membershipMrr(members, plans)
  const expenseTotal = Math.round(expenses.reduce((sum, e) => sum + (e.amount || 0), 0))
  const totalRevenue = posRevenue + membershipRevenue
  const netProfit = totalRevenue - expenseTotal
  const margin = totalRevenue ? netProfit / totalRevenue : 0
  return { posRevenue, membershipRevenue, totalRevenue, expenseTotal, netProfit, margin }
}

// Daily income (orders) vs expense series for the cash-flow chart.
export function cashFlowByDay(orders, expenses, days = 14) {
  const today = startOfDay(new Date())
  const buckets = []
  for (let i = days - 1; i >= 0; i--) {
    const day = new Date(today.getTime() - i * MS_DAY)
    buckets.push({
      key: day.toDateString(),
      label: day.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      income: 0,
      expense: 0,
    })
  }
  const index = new Map(buckets.map((b) => [b.key, b]))
  orders.forEach((o) => {
    const bucket = index.get(startOfDay(o.date).toDateString())
    if (bucket) bucket.income += o.total || 0
  })
  expenses.forEach((e) => {
    const bucket = index.get(startOfDay(e.date).toDateString())
    if (bucket) bucket.expense += e.amount || 0
  })
  return buckets.map((b) => ({
    label: b.label,
    income: Math.round(b.income),
    expense: Math.round(b.expense),
  }))
}

// Expense totals grouped by category (for the breakdown donut).
export function expenseBreakdown(expenses, categories) {
  const totals = {}
  expenses.forEach((e) => {
    totals[e.category] = (totals[e.category] || 0) + (e.amount || 0)
  })
  return categories
    .map((c) => ({ name: c.name, value: Math.round(totals[c.id] || 0), color: c.color }))
    .filter((entry) => entry.value > 0)
}

// Members whose membership is expiring or lapsed — i.e. a payment is due.
export function pendingPayments(members, plans) {
  const planOf = new Map(plans.map((p) => [p.id, p]))
  return members
    .filter((m) => m.status === "expiring" || m.status === "suspended")
    .map((m) => {
      const plan = planOf.get(m.plan) || plans[0]
      return {
        id: m.id,
        name: m.name,
        plan: plan.name,
        planId: plan.id,
        amount: plan.price,
        status: m.status,
        due: m.end,
      }
    })
    .sort((a, b) => new Date(a.due) - new Date(b.due))
}

// --- Statistics & reports (Step 13) ---

const RANGE_DAYS = { daily: 1, weekly: 7, monthly: 30, yearly: 365 }

const TREND_BUCKETS = {
  daily: { count: 14, unit: "day" },
  weekly: { count: 8, unit: "week" },
  monthly: { count: 6, unit: "month" },
  yearly: { count: 4, unit: "year" },
}

// Inclusive start Date for a named range, anchored to start of day.
function rangeStart(range) {
  const days = RANGE_DAYS[range] || 30
  const start = startOfDay(new Date())
  start.setDate(start.getDate() - (days - 1))
  return start
}

// Headline KPIs for the selected reporting window.
export function reportSummary(orders, members, expenses, range) {
  const from = rangeStart(range).getTime()
  const periodOrders = orders.filter((o) => new Date(o.date).getTime() >= from)
  const periodExpenses = expenses.filter((e) => new Date(e.date).getTime() >= from)
  const periodMembers = members.filter((m) => new Date(m.start).getTime() >= from)
  const revenue = Math.round(periodOrders.reduce((sum, o) => sum + (o.total || 0), 0))
  const spend = Math.round(periodExpenses.reduce((sum, e) => sum + (e.amount || 0), 0))
  const orderCount = periodOrders.length
  return {
    revenue,
    spend,
    net: revenue - spend,
    orderCount,
    avgOrder: orderCount ? Math.round(revenue / orderCount) : 0,
    newMembers: periodMembers.length,
  }
}

// Builds time buckets (day / week / month / year) for the selected range.
function buildTrendBuckets(range) {
  const cfg = TREND_BUCKETS[range] || TREND_BUCKETS.monthly
  const now = new Date()
  const buckets = []
  for (let i = cfg.count - 1; i >= 0; i--) {
    let start
    let end
    let label
    if (cfg.unit === "day") {
      start = startOfDay(new Date(now.getTime() - i * MS_DAY))
      end = new Date(start.getTime() + MS_DAY)
      label = start.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    } else if (cfg.unit === "week") {
      start = startOfDay(new Date(now.getTime() - i * 7 * MS_DAY))
      end = new Date(start.getTime() + 7 * MS_DAY)
      label = start.toLocaleDateString("en-US", { month: "short", day: "numeric" })
    } else if (cfg.unit === "month") {
      start = new Date(now.getFullYear(), now.getMonth() - i, 1)
      end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1)
      label = start.toLocaleDateString("en-US", { month: "short", year: "2-digit" })
    } else {
      start = new Date(now.getFullYear() - i, 0, 1)
      end = new Date(now.getFullYear() - i + 1, 0, 1)
      label = String(start.getFullYear())
    }
    buckets.push({ start: start.getTime(), end: end.getTime(), label, income: 0, expense: 0 })
  }
  return buckets
}

// Income (orders) vs expense series bucketed for the selected range.
export function revenueTrend(orders, expenses, range) {
  const buckets = buildTrendBuckets(range)
  const place = (list, key) => {
    list.forEach((item) => {
      const t = new Date(item.date).getTime()
      const bucket = buckets.find((b) => t >= b.start && t < b.end)
      if (bucket) bucket[key] += item.amount != null ? item.amount : item.total || 0
    })
  }
  place(orders, "income")
  place(expenses, "expense")
  return buckets.map((b) => ({
    label: b.label,
    income: Math.round(b.income),
    expense: Math.round(b.expense),
  }))
}

// Membership retention & churn snapshot.
export function retentionStats(members) {
  const total = members.length
  const active = members.filter((m) => m.status === "active").length
  const expiring = members.filter((m) => m.status === "expiring").length
  const suspended = members.filter((m) => m.status === "suspended").length
  const retained = active + expiring
  const divisor = total || 1
  const avgVisits = Math.round(
    members.reduce((sum, m) => sum + (m.visits || 0), 0) / divisor,
  )
  return {
    total,
    active,
    expiring,
    suspended,
    retentionRate: retained / divisor,
    churnRate: suspended / divisor,
    avgVisits,
  }
}

// Member counts grouped by status, for the retention bar chart.
export function memberStatusBreakdown(members) {
  const colors = { active: "var(--success)", expiring: "var(--warning)", suspended: "var(--danger)" }
  const counts = { active: 0, expiring: 0, suspended: 0 }
  members.forEach((m) => {
    if (counts[m.status] != null) counts[m.status] += 1
  })
  return [
    { label: "Active", value: counts.active, color: colors.active },
    { label: "Expiring", value: counts.expiring, color: colors.expiring },
    { label: "Suspended", value: counts.suspended, color: colors.suspended },
  ]
}
