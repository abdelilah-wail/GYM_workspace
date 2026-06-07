import { AlertTriangle, ShoppingBag, UserPlus } from "lucide-react"
import { formatMoney } from "../../lib/format"
import { planById } from "../../lib/mockData"

const ICONS = {
  sale: ShoppingBag,
  member: UserPlus,
  expiring: AlertTriangle,
}

const TONES = {
  sale: "text-[color:var(--success)] bg-[var(--success-bg)]",
  member: "text-[color:var(--info)] bg-[var(--info-bg)]",
  expiring: "text-[color:var(--warning)] bg-[var(--warning-bg)]",
}

function timeAgo(date) {
  const diff = Date.now() - new Date(date).getTime()
  const mins = Math.max(1, Math.round(diff / 60000))
  if (mins < 60) return mins + "m ago"
  const hours = Math.round(mins / 60)
  if (hours < 24) return hours + "h ago"
  const days = Math.round(hours / 24)
  return days + "d ago"
}

export default function ActivityFeed({ items }) {
  if (!items || !items.length) {
    return <p className="py-6 text-center text-sm text-text-3">No recent activity.</p>
  }
  return (
    <ul className="-mx-2 space-y-0.5">
      {items.map((item) => {
        const Icon = ICONS[item.type] || ShoppingBag
        const label =
          item.type === "sale"
            ? "Sold " + item.title
            : item.type === "expiring"
              ? item.title + " · expiring soon"
              : item.title + " joined"
        const meta =
          item.type === "sale" ? formatMoney(item.meta) : planById(item.meta).name
        return (
          <li
            key={item.id}
            className="flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-bg-2"
          >
            <span className={"grid h-9 w-9 shrink-0 place-items-center rounded-full " + (TONES[item.type] || TONES.sale)}>
              <Icon className="h-4 w-4" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-text">{label}</p>
              <p className="text-xs text-text-3">{meta}</p>
            </div>
            <span className="shrink-0 text-xs text-text-3">{timeAgo(item.date)}</span>
          </li>
        )
      })}
    </ul>
  )
}
