import { Ban, CheckCircle2, Eye, Pencil, RefreshCw, Trash2 } from "lucide-react"
import { Badge, Td, Tr } from "../ui"
import { daysUntil, formatDate, initials } from "../../lib/format"
import { planById } from "../../lib/mockData"

const STATUS_TONE = { active: "green", expiring: "amber", suspended: "red" }
const STATUS_LABEL = {
  active: "Active",
  expiring: "Expiring soon",
  suspended: "Suspended",
}

export default function MemberRow({
  member,
  onView,
  onEdit,
  onRenew,
  onToggleStatus,
  onDelete,
}) {
  const plan = planById(member.plan)
  const left = daysUntil(member.end)
  const suspended = member.status === "suspended"
  const avatarStyle = { backgroundColor: plan.color + "1f", color: plan.color }
  const dotStyle = { backgroundColor: plan.color }

  function stop(handler) {
    return (e) => {
      e.stopPropagation()
      handler(member)
    }
  }

  const leftLabel =
    left > 0
      ? left + " days left"
      : left === 0
        ? "Ends today"
        : Math.abs(left) + " days ago"
  const leftClass =
    left > 7
      ? "text-text-3"
      : left >= 0
        ? "text-[color:var(--warning)]"
        : "text-[color:var(--danger)]"

  return (
    <Tr className="cursor-pointer" onClick={() => onView(member)}>
      <Td>
        <div className="flex items-center gap-3">
          <span
            style={avatarStyle}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold"
          >
            {initials(member.name)}
          </span>
          <div className="min-w-0">
            <p className="truncate font-medium text-text">{member.name}</p>
            <p className="truncate text-xs text-text-3">
              {member.email || member.phone}
            </p>
          </div>
        </div>
      </Td>
      <Td>
        <span className="inline-flex items-center gap-2 text-text-2">
          <span style={dotStyle} className="h-2 w-2 rounded-full" />
          {plan.name}
        </span>
      </Td>
      <Td>
        <Badge tone={STATUS_TONE[member.status] || "gray"} dot>
          {STATUS_LABEL[member.status] || member.status}
        </Badge>
      </Td>
      <Td>
        <div className="leading-tight">
          <p className="text-text-2">{formatDate(member.end)}</p>
          <p className={"text-xs " + leftClass}>{leftLabel}</p>
        </div>
      </Td>
      <Td className="tabular text-text-2">{member.visits}</Td>
      <Td>
        <div className="flex items-center justify-end gap-1">
          <button onClick={stop(onView)} title="View profile" className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-text">
            <Eye className="h-4 w-4" />
          </button>
          <button onClick={stop(onEdit)} title="Edit" className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-text">
            <Pencil className="h-4 w-4" />
          </button>
          <button onClick={stop(onRenew)} title="Renew" className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-[color:var(--success)]">
            <RefreshCw className="h-4 w-4" />
          </button>
          <button onClick={stop(onToggleStatus)} title={suspended ? "Reactivate" : "Suspend"} className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-text">
            {suspended ? <CheckCircle2 className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
          </button>
          <button onClick={stop(onDelete)} title="Delete" className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-[color:var(--danger)]">
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </Td>
    </Tr>
  )
}
