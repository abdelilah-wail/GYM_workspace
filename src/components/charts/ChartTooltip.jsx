import { formatMoney } from "../../lib/format"

// Shared premium tooltip for every chart. Pass prefix="$" to render money.
export default function ChartTooltip({ active, payload, label, prefix }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="rounded-xl border border-border bg-card px-3 py-2 shadow-lg">
      {label ? <p className="mb-1 text-xs font-medium text-text-3">{label}</p> : null}
      {payload.map((entry) => (
        <p key={entry.dataKey || entry.name} className="text-sm font-semibold text-text tabular">
          {prefix === "$" ? formatMoney(entry.value) : entry.value}
        </p>
      ))}
    </div>
  )
}
