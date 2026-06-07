// Formatting helpers shared across the app.

export function formatMoney(value, currency = "USD") {
  const n = Number(value) || 0
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    maximumFractionDigits: n % 1 === 0 ? 0 : 2,
  }).format(n)
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-US").format(Number(value) || 0)
}

export function formatDate(value, opts) {
  if (!value) return "—"
  const d = new Date(value)
  if (Number.isNaN(d.getTime())) return "—"
  return d.toLocaleDateString(
    "en-US",
    opts || { month: "short", day: "numeric", year: "numeric" },
  )
}

export function initials(name) {
  return String(name || "")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("")
}

export function daysBetween(from, to) {
  const a = new Date(from).getTime()
  const b = new Date(to).getTime()
  if (Number.isNaN(a) || Number.isNaN(b)) return 0
  return Math.round((b - a) / 86400000)
}

// Days until a date from today (negative = already passed).
export function daysUntil(date) {
  return daysBetween(new Date(), date)
}

export function titleCase(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}
