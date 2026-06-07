import { useEffect, useState } from "react"
import { Button, Drawer, Input, Label, Select } from "../ui"
import { PLANS } from "../../lib/mockData"

const STATUS_OPTIONS = [
  { value: "active", label: "Active" },
  { value: "expiring", label: "Expiring soon" },
  { value: "suspended", label: "Suspended" },
]

function todayISO() {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  return d.toISOString().slice(0, 10)
}

function addMonths(dateStr, months) {
  const d = new Date(dateStr + "T12:00:00")
  d.setMonth(d.getMonth() + months)
  return d
}

function blankForm() {
  return {
    name: "",
    phone: "",
    email: "",
    plan: "monthly",
    start: todayISO(),
    status: "active",
    notes: "",
    customMonths: 1,
  }
}

export default function MemberFormDrawer({ open, onClose, member, onSubmit }) {
  const [form, setForm] = useState(blankForm)

  useEffect(() => {
    if (!open) return
    if (member) {
      setForm({
        name: member.name || "",
        phone: member.phone || "",
        email: member.email || "",
        plan: member.plan || "monthly",
        start: (member.start || "").slice(0, 10) || todayISO(),
        status: member.status || "active",
        notes: member.notes || "",
        customMonths: 1,
      })
    } else {
      setForm(blankForm())
    }
  }, [open, member])

  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  const isCustom = form.plan === "custom"

  function handleSubmit(e) {
    e.preventDefault()
    const plan = PLANS.find((p) => p.id === form.plan) || PLANS[0]
    const months = plan.duration || Number(form.customMonths) || 1
    const payload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      plan: form.plan,
      start: new Date(form.start + "T12:00:00").toISOString(),
      end: addMonths(form.start, months).toISOString(),
      status: form.status,
      notes: form.notes.trim(),
    }
    onSubmit(payload)
  }

  return (
    <Drawer open={open} onClose={onClose} title={member ? "Edit member" : "Add member"}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="m-name">Full name</Label>
          <Input id="m-name" value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="Jordan Rivera" required />
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="m-phone">Phone</Label>
            <Input id="m-phone" value={form.phone} onChange={(e) => set("phone", e.target.value)} placeholder="+1 202 555 0100" />
          </div>
          <div>
            <Label htmlFor="m-email">Email</Label>
            <Input id="m-email" type="email" value={form.email} onChange={(e) => set("email", e.target.value)} placeholder="name@example.com" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <Label htmlFor="m-plan">Plan</Label>
            <Select id="m-plan" value={form.plan} onChange={(e) => set("plan", e.target.value)}>
              {PLANS.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="m-start">Start date</Label>
            <Input id="m-start" type="date" value={form.start} onChange={(e) => set("start", e.target.value)} required />
          </div>
        </div>
        {isCustom ? (
          <div>
            <Label htmlFor="m-months">Custom duration (months)</Label>
            <Input id="m-months" type="number" min="1" value={form.customMonths} onChange={(e) => set("customMonths", e.target.value)} />
          </div>
        ) : null}
        <div>
          <Label htmlFor="m-status">Status</Label>
          <Select id="m-status" value={form.status} onChange={(e) => set("status", e.target.value)}>
            {STATUS_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </Select>
        </div>
        <div>
          <Label htmlFor="m-notes">Notes</Label>
          <textarea
            id="m-notes"
            value={form.notes}
            onChange={(e) => set("notes", e.target.value)}
            placeholder="Internal notes, preferences, reminders…"
            className="min-h-[88px] w-full rounded-xl surface px-3 py-2 text-sm text-text placeholder:text-text-3 outline-none transition focus:border-border-strong"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button variant="soft" type="button" onClick={onClose}>Cancel</Button>
          <Button type="submit">{member ? "Save changes" : "Add member"}</Button>
        </div>
      </form>
    </Drawer>
  )
}
