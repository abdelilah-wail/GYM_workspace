import {
  Ban,
  CalendarDays,
  CheckCircle2,
  Mail,
  Pencil,
  Phone,
  RefreshCw,
} from "lucide-react"
import { Badge, Button, Drawer } from "../ui"
import {
  daysBetween,
  daysUntil,
  formatDate,
  formatMoney,
  initials,
} from "../../lib/format"
import { planById } from "../../lib/mockData"

const STATUS_TONE = { active: "green", expiring: "amber", suspended: "red" }
const STATUS_LABEL = {
  active: "Active",
  expiring: "Expiring soon",
  suspended: "Suspended",
}

export default function MemberProfileDrawer({
  open,
  onClose,
  member,
  onEdit,
  onRenew,
  onToggleStatus,
}) {
  if (!member) {
    return <Drawer open={open} onClose={onClose} title="Member profile" />
  }

  const plan = planById(member.plan)
  const left = daysUntil(member.end)
  const tenure = Math.max(0, daysBetween(member.start, new Date()))
  const suspended = member.status === "suspended"
  const avatarStyle = { backgroundColor: plan.color + "1f", color: plan.color }

  const facts = [
    { label: "Plan", value: plan.name },
    { label: "Plan price", value: plan.duration ? formatMoney(plan.price) : "Custom" },
    { label: "Member since", value: formatDate(member.start) },
    { label: "Renews / ends", value: formatDate(member.end) },
    {
      label: "Days remaining",
      value: left >= 0 ? left + " days" : Math.abs(left) + " days overdue",
    },
    { label: "Total visits", value: String(member.visits || 0) },
  ]

  const timeline = [
    { title: "Joined GYMFLOW PRO", meta: formatDate(member.start) },
    {
      title: plan.name + " plan activated",
      meta:
        (plan.duration ? formatMoney(plan.price) : "Custom") +
        " · " +
        (plan.duration ? plan.duration + " mo" : "flexible"),
    },
    {
      title: left >= 0 ? "Active membership" : "Membership lapsed",
      meta: tenure + " days as a member",
    },
    { title: "Renewal due", meta: formatDate(member.end) },
  ]

  return (
    <Drawer open={open} onClose={onClose} title="Member profile">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <span style={avatarStyle} className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl text-base font-semibold">
            {initials(member.name)}
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-lg font-semibold text-text">{member.name}</h3>
            <div className="mt-1">
              <Badge tone={STATUS_TONE[member.status] || "gray"} dot>
                {STATUS_LABEL[member.status] || member.status}
              </Badge>
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <a href={"mailto:" + member.email} className="flex items-center gap-2 text-sm text-text-2 transition hover:text-text">
            <Mail className="h-4 w-4 text-text-3" />
            {member.email || "—"}
          </a>
          <a href={"tel:" + member.phone} className="flex items-center gap-2 text-sm text-text-2 transition hover:text-text">
            <Phone className="h-4 w-4 text-text-3" />
            {member.phone || "—"}
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {facts.map((f) => (
            <div key={f.label} className="rounded-xl border border-border bg-bg-2 px-3 py-2.5">
              <p className="text-xs text-text-3">{f.label}</p>
              <p className="mt-0.5 text-sm font-medium text-text">{f.value}</p>
            </div>
          ))}
        </div>

        {member.notes ? (
          <div className="rounded-xl border border-border bg-bg-2 px-3 py-2.5">
            <p className="text-xs text-text-3">Notes</p>
            <p className="mt-0.5 text-sm text-text-2">{member.notes}</p>
          </div>
        ) : null}

        <div>
          <p className="mb-3 flex items-center gap-2 text-sm font-semibold text-text">
            <CalendarDays className="h-4 w-4 text-text-3" />
            Membership history
          </p>
          <ol className="relative space-y-4 border-l border-border pl-5">
            {timeline.map((t, i) => (
              <li key={i} className="relative">
                <span className="absolute -left-[23px] top-1 h-2.5 w-2.5 rounded-full bg-accent" />
                <p className="text-sm font-medium text-text">{t.title}</p>
                <p className="text-xs text-text-3">{t.meta}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-border pt-4">
          <Button variant="soft" size="sm" onClick={() => onEdit(member)}>
            <Pencil className="h-4 w-4" />
            Edit
          </Button>
          <Button variant="soft" size="sm" onClick={() => onRenew(member)}>
            <RefreshCw className="h-4 w-4" />
            Renew
          </Button>
          <Button variant="soft" size="sm" onClick={() => onToggleStatus(member)}>
            {suspended ? <CheckCircle2 className="h-4 w-4" /> : <Ban className="h-4 w-4" />}
            {suspended ? "Reactivate" : "Suspend"}
          </Button>
        </div>
      </div>
    </Drawer>
  )
}
