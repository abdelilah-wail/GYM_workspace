import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  AlertCircle,
  CreditCard,
  DollarSign,
  Plus,
  Receipt,
  TrendingDown,
  TrendingUp,
  Wallet,
} from "lucide-react"
import {
  Badge,
  Button,
  GlassCard,
  Input,
  Label,
  Modal,
  Select,
  Table,
  Td,
  Th,
  Tr,
  useToast,
} from "../components/ui"
import CashFlowChart from "../components/charts/CashFlowChart"
import DonutChart from "../components/charts/DonutChart"
import { useOrders } from "../context/OrdersContext"
import { useMembers } from "../context/MembersContext"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { EXPENSE_CATEGORIES, PLANS, planById, seedExpenses } from "../lib/mockData"
import { formatDate, formatMoney } from "../lib/format"
import {
  cashFlowByDay,
  expenseBreakdown,
  financeSummary,
  pendingPayments,
} from "../lib/analytics"

const summaryV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const chipV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

function blankExpense() {
  return { label: "", category: "rent", amount: "" }
}

function dotStyle(color) {
  return { backgroundColor: color }
}

function categoryName(id) {
  const c = EXPENSE_CATEGORIES.find((x) => x.id === id)
  return c ? c.name : id
}

function renewedEnd(months) {
  const d = new Date()
  d.setHours(12, 0, 0, 0)
  d.setMonth(d.getMonth() + (months || 1))
  return d.toISOString()
}

export default function Payments() {
  const { orders } = useOrders()
  const { members, updateMember } = useMembers()
  const [expenses, setExpenses] = useLocalStorage("expenses", seedExpenses())
  const { toast } = useToast()

  const [expenseOpen, setExpenseOpen] = useState(false)
  const [form, setForm] = useState(blankExpense)
  const [settling, setSettling] = useState(null)

  const fin = useMemo(
    () => financeSummary(orders, members, PLANS, expenses),
    [orders, members, expenses],
  )
  const cashFlow = useMemo(
    () => cashFlowByDay(orders, expenses, 14),
    [orders, expenses],
  )
  const byCategory = useMemo(
    () => expenseBreakdown(expenses, EXPENSE_CATEGORIES),
    [expenses],
  )
  const pending = useMemo(() => pendingPayments(members, PLANS), [members])
  const outstanding = useMemo(
    () => pending.reduce((sum, p) => sum + p.amount, 0),
    [pending],
  )
  const flowTotals = useMemo(
    () =>
      cashFlow.reduce(
        (acc, d) => {
          acc.income += d.income
          acc.expense += d.expense
          return acc
        },
        { income: 0, expense: 0 },
      ),
    [cashFlow],
  )
  const recentExpenses = useMemo(
    () =>
      [...expenses]
        .sort((a, b) => new Date(b.date) - new Date(a.date))
        .slice(0, 6),
    [expenses],
  )

  const summary = [
    { icon: DollarSign, label: "Total revenue", value: formatMoney(fin.totalRevenue), tone: "text-text" },
    { icon: Wallet, label: "Membership MRR", value: formatMoney(fin.membershipRevenue), tone: "text-text" },
    { icon: Receipt, label: "Product sales", value: formatMoney(fin.posRevenue), tone: "text-text" },
    { icon: TrendingDown, label: "Expenses", value: formatMoney(fin.expenseTotal), tone: "text-[color:var(--danger)]" },
    { icon: TrendingUp, label: "Net profit", value: formatMoney(fin.netProfit), tone: fin.netProfit >= 0 ? "text-[color:var(--success)]" : "text-[color:var(--danger)]" },
  ]

  function setField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function submitExpense(e) {
    e.preventDefault()
    const amount = Math.max(0, Number(form.amount) || 0)
    if (!amount) return
    const record = {
      id: "x" + Date.now(),
      category: form.category,
      label: form.label.trim() || "Expense",
      amount,
      date: new Date().toISOString(),
    }
    setExpenses((prev) => [record, ...prev])
    toast({ title: "Expense logged", description: formatMoney(amount), type: "success" })
    setExpenseOpen(false)
    setForm(blankExpense())
  }

  function confirmSettle() {
    const item = settling
    const plan = planById(item.planId)
    updateMember(item.id, {
      status: "active",
      start: new Date().toISOString(),
      end: renewedEnd(plan.duration),
    })
    toast({
      title: "Payment recorded",
      description: item.name + " · " + formatMoney(item.amount),
      type: "success",
    })
    setSettling(null)
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Finance</p>
          <h1 className="display text-2xl font-semibold leading-tight">Revenue &amp; Payments</h1>
          <p className="mt-1 text-sm text-text-2">
            Cash flow, expenses, and outstanding member payments.
          </p>
        </div>
        <Button onClick={() => setExpenseOpen(true)}>
          <Plus className="h-4 w-4" />
          Log expense
        </Button>
      </header>

      <motion.div
        variants={summaryV}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 lg:grid-cols-5"
      >
        {summary.map((s) => {
          const Icon = s.icon
          return (
            <motion.div key={s.label} variants={chipV}>
              <GlassCard className="p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-bg-2 text-text-2">
                  <Icon className="h-4 w-4" />
                </span>
                <p className={"mt-3 text-xl font-semibold tabular " + s.tone}>{s.value}</p>
                <p className="text-sm text-text-2">{s.label}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
        <GlassCard className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-text">Cash flow</p>
              <p className="text-xs text-text-3">Last 14 days</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--success)]" />
                <span className="text-text-2">Income {formatMoney(flowTotals.income)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--danger)]" />
                <span className="text-text-2">Expense {formatMoney(flowTotals.expense)}</span>
              </span>
            </div>
          </div>
          <CashFlowChart data={cashFlow} />
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-text">Expense breakdown</p>
          <p className="mb-2 text-xs text-text-3">By category</p>
          {byCategory.length ? (
            <>
              <DonutChart data={byCategory} prefix="$" />
              <div className="mt-4 space-y-2">
                {byCategory.map((c) => (
                  <div key={c.name} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={dotStyle(c.color)} />
                      <span className="text-text-2">{c.name}</span>
                    </span>
                    <span className="tabular text-text">{formatMoney(c.value)}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <p className="py-10 text-center text-sm text-text-3">No expenses logged.</p>
          )}
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <GlassCard className="p-0">
          <div className="flex items-center justify-between gap-3 border-b border-border p-4">
            <div>
              <p className="text-sm font-semibold text-text">Pending payments</p>
              <p className="text-xs text-text-3">
                {pending.length} member{pending.length === 1 ? "" : "s"} · {formatMoney(outstanding)} outstanding
              </p>
            </div>
            <AlertCircle className="h-4 w-4 text-[color:var(--warning)]" />
          </div>
          {pending.length ? (
            <Table>
              <thead>
                <Tr>
                  <Th>Member</Th>
                  <Th>Plan</Th>
                  <Th>Due</Th>
                  <Th className="text-right">Amount</Th>
                  <Th className="text-right">Action</Th>
                </Tr>
              </thead>
              <tbody>
                {pending.map((p) => (
                  <Tr key={p.id}>
                    <Td>
                      <p className="font-medium text-text">{p.name}</p>
                      <Badge tone={p.status === "suspended" ? "red" : "amber"}>
                        {p.status === "suspended" ? "Overdue" : "Due soon"}
                      </Badge>
                    </Td>
                    <Td className="text-text-2">{p.plan}</Td>
                    <Td className="text-text-2">{formatDate(p.due)}</Td>
                    <Td className="text-right tabular text-text">{formatMoney(p.amount)}</Td>
                    <Td className="text-right">
                      <Button size="sm" variant="soft" onClick={() => setSettling(p)}>
                        <CreditCard className="h-4 w-4" />
                        Record
                      </Button>
                    </Td>
                  </Tr>
                ))}
              </tbody>
            </Table>
          ) : (
            <p className="p-10 text-center text-sm text-text-3">
              All members are paid up. 🎉
            </p>
          )}
        </GlassCard>

        <GlassCard className="p-5">
          <p className="mb-3 text-sm font-semibold text-text">Recent expenses</p>
          {recentExpenses.length ? (
            <div className="space-y-3">
              {recentExpenses.map((x) => (
                <div key={x.id} className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-text">{x.label}</p>
                    <p className="text-xs text-text-3">
                      {categoryName(x.category)} · {formatDate(x.date)}
                    </p>
                  </div>
                  <span className="tabular text-sm text-[color:var(--danger)]">
                    -{formatMoney(x.amount)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="py-6 text-center text-sm text-text-3">No expenses yet.</p>
          )}
        </GlassCard>
      </div>

      <Modal
        open={expenseOpen}
        onClose={() => setExpenseOpen(false)}
        title="Log expense"
        footer={
          <>
            <Button variant="ghost" onClick={() => setExpenseOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="expense-form">
              Save expense
            </Button>
          </>
        }
      >
        <form id="expense-form" onSubmit={submitExpense} className="space-y-4">
          <div>
            <Label htmlFor="x-label">Description</Label>
            <Input
              id="x-label"
              value={form.label}
              onChange={(e) => setField("label", e.target.value)}
              placeholder="Trainer payroll"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="x-cat">Category</Label>
              <Select
                id="x-cat"
                value={form.category}
                onChange={(e) => setField("category", e.target.value)}
              >
                {EXPENSE_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </Select>
            </div>
            <div>
              <Label htmlFor="x-amount">Amount ($)</Label>
              <Input
                id="x-amount"
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(e) => setField("amount", e.target.value)}
                required
              />
            </div>
          </div>
        </form>
      </Modal>

      <Modal
        open={Boolean(settling)}
        onClose={() => setSettling(null)}
        title="Record payment"
        footer={
          <>
            <Button variant="ghost" onClick={() => setSettling(null)}>
              Cancel
            </Button>
            <Button onClick={confirmSettle}>
              <CreditCard className="h-4 w-4" />
              Mark paid
            </Button>
          </>
        }
      >
        {settling ? (
          <div className="space-y-3 text-sm">
            <p className="text-text-2">
              Record a <span className="font-medium text-text">{settling.plan}</span> payment of{" "}
              <span className="font-medium text-text">{formatMoney(settling.amount)}</span> from{" "}
              <span className="font-medium text-text">{settling.name}</span>?
            </p>
            <p className="text-text-3">This renews the membership and marks it active.</p>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
