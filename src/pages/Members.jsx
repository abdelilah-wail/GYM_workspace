import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import { Plus, Search, Users } from "lucide-react"
import {
  Badge,
  Button,
  GlassCard,
  Input,
  Modal,
  Select,
  Table,
  Th,
  Tr,
  useToast,
} from "../components/ui"
import MemberRow from "../components/widgets/MemberRow"
import MemberFormDrawer from "../components/members/MemberFormDrawer"
import MemberProfileDrawer from "../components/members/MemberProfileDrawer"
import { useMembers } from "../context/MembersContext"
import { PLANS, planById } from "../lib/mockData"

const STATUS_FILTERS = [
  { value: "all", label: "All statuses" },
  { value: "active", label: "Active" },
  { value: "expiring", label: "Expiring soon" },
  { value: "suspended", label: "Suspended" },
]

const SORTS = [
  { value: "recent", label: "Newest first" },
  { value: "name", label: "Name A–Z" },
  { value: "ending", label: "Ending soonest" },
  { value: "visits", label: "Most visits" },
]

const summaryV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const chipV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

function addMonths(dateLike, months) {
  const d = new Date(dateLike)
  d.setHours(12, 0, 0, 0)
  d.setMonth(d.getMonth() + months)
  return d
}

export default function Members() {
  const { members, addMember, updateMember, removeMember } = useMembers()
  const { toast } = useToast()

  const [query, setQuery] = useState("")
  const [planFilter, setPlanFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")
  const [sort, setSort] = useState("recent")

  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [profileOpen, setProfileOpen] = useState(false)
  const [viewing, setViewing] = useState(null)
  const [deleting, setDeleting] = useState(null)

  const counts = useMemo(() => {
    return {
      total: members.length,
      active: members.filter((m) => m.status === "active").length,
      expiring: members.filter((m) => m.status === "expiring").length,
      suspended: members.filter((m) => m.status === "suspended").length,
    }
  }, [members])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = members.filter((m) => {
      const matchesQuery =
        !q ||
        m.name.toLowerCase().includes(q) ||
        (m.email || "").toLowerCase().includes(q) ||
        (m.phone || "").toLowerCase().includes(q)
      const matchesPlan = planFilter === "all" || m.plan === planFilter
      const matchesStatus = statusFilter === "all" || m.status === statusFilter
      return matchesQuery && matchesPlan && matchesStatus
    })
    const sorted = [...list]
    if (sort === "name") sorted.sort((a, b) => a.name.localeCompare(b.name))
    else if (sort === "ending")
      sorted.sort((a, b) => new Date(a.end) - new Date(b.end))
    else if (sort === "visits")
      sorted.sort((a, b) => (b.visits || 0) - (a.visits || 0))
    else sorted.sort((a, b) => new Date(b.start) - new Date(a.start))
    return sorted
  }, [members, query, planFilter, statusFilter, sort])

  function openAdd() {
    setEditing(null)
    setFormOpen(true)
  }
  function openEdit(member) {
    setProfileOpen(false)
    setEditing(member)
    setFormOpen(true)
  }
  function openProfile(member) {
    setViewing(member)
    setProfileOpen(true)
  }

  function handleSubmit(payload) {
    if (editing) {
      updateMember(editing.id, payload)
      toast({ title: "Member updated", description: payload.name, type: "success" })
    } else {
      addMember({ ...payload, visits: 0 })
      toast({ title: "Member added", description: payload.name, type: "success" })
    }
    setFormOpen(false)
    setEditing(null)
  }

  function handleRenew(member) {
    const plan = planById(member.plan)
    const months = plan.duration || 1
    const base = new Date(member.end) > new Date() ? member.end : new Date()
    const end = addMonths(base, months).toISOString()
    updateMember(member.id, { end, status: "active" })
    setViewing((prev) =>
      prev && prev.id === member.id ? { ...prev, end, status: "active" } : prev,
    )
    toast({
      title: "Membership renewed",
      description: member.name + " · " + plan.name,
      type: "success",
    })
  }

  function handleToggleStatus(member) {
    const next = member.status === "suspended" ? "active" : "suspended"
    updateMember(member.id, { status: next })
    setViewing((prev) =>
      prev && prev.id === member.id ? { ...prev, status: next } : prev,
    )
    toast({
      title: next === "suspended" ? "Member suspended" : "Member reactivated",
      description: member.name,
      type: next === "suspended" ? "warning" : "success",
    })
  }

  function confirmDelete(member) {
    setProfileOpen(false)
    setDeleting(member)
  }
  function doDelete() {
    if (!deleting) return
    removeMember(deleting.id)
    toast({ title: "Member removed", description: deleting.name, type: "danger" })
    setDeleting(null)
  }

  const summary = [
    { label: "Total members", value: counts.total, tone: "blue" },
    { label: "Active", value: counts.active, tone: "green" },
    { label: "Expiring soon", value: counts.expiring, tone: "amber" },
    { label: "Suspended", value: counts.suspended, tone: "red" },
  ]

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Management</p>
          <h1 className="display text-2xl font-semibold leading-tight">Members</h1>
          <p className="mt-1 text-sm text-text-2">
            Manage memberships, renewals, and member profiles.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add member
        </Button>
      </header>

      <motion.div variants={summaryV} initial="hidden" animate="show" className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {summary.map((s) => (
          <motion.div key={s.label} variants={chipV}>
            <GlassCard className="p-4">
              <div className="flex items-center justify-between">
                <p className="text-sm text-text-2">{s.label}</p>
                <Badge tone={s.tone} dot />
              </div>
              <p className="mt-2 text-2xl font-semibold tabular text-text">{s.value}</p>
            </GlassCard>
          </motion.div>
        ))}
      </motion.div>

      <GlassCard className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="lg:w-72">
            <Input icon={Search} placeholder="Search name, email, phone…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Select className="w-auto" value={planFilter} onChange={(e) => setPlanFilter(e.target.value)}>
              <option value="all">All plans</option>
              {PLANS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
            <Select className="w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              {STATUS_FILTERS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
            <Select className="w-auto" value={sort} onChange={(e) => setSort(e.target.value)}>
              {SORTS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </Select>
          </div>
        </div>

        <div className="mt-4">
          {filtered.length ? (
            <Table>
              <thead>
                <Tr className="hover:bg-transparent">
                  <Th>Member</Th>
                  <Th>Plan</Th>
                  <Th>Status</Th>
                  <Th>Renews</Th>
                  <Th>Visits</Th>
                  <Th className="text-right">Actions</Th>
                </Tr>
              </thead>
              <tbody>
                {filtered.map((m) => (
                  <MemberRow
                    key={m.id}
                    member={m}
                    onView={openProfile}
                    onEdit={openEdit}
                    onRenew={handleRenew}
                    onToggleStatus={handleToggleStatus}
                    onDelete={confirmDelete}
                  />
                ))}
              </tbody>
            </Table>
          ) : (
            <div className="grid place-items-center py-16 text-center">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-bg-2 text-text-3">
                <Users className="h-6 w-6" />
              </div>
              <p className="mt-3 font-medium text-text">No members found</p>
              <p className="mt-1 text-sm text-text-2">
                Try adjusting your search or filters, or add a new member.
              </p>
            </div>
          )}
        </div>
      </GlassCard>

      <MemberFormDrawer open={formOpen} onClose={() => setFormOpen(false)} member={editing} onSubmit={handleSubmit} />

      <MemberProfileDrawer
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        member={viewing}
        onEdit={openEdit}
        onRenew={handleRenew}
        onToggleStatus={handleToggleStatus}
      />

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Remove member"
        footer={
          <div className="flex justify-end gap-2">
            <Button variant="soft" onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="danger" onClick={doDelete}>Remove</Button>
          </div>
        }
      >
        <p className="text-sm text-text-2">
          Are you sure you want to remove the membership for{" "}
          <span className="font-medium text-text">{deleting ? deleting.name : ""}</span>?
          This cannot be undone.
        </p>
      </Modal>
    </div>
  )
}
