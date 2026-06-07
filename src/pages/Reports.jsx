import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  Activity,
  FileSpreadsheet,
  FileText,
  Receipt,
  Repeat,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react"
import { Badge, Button, GlassCard, Segmented, useToast } from "../components/ui"
import CashFlowChart from "../components/charts/CashFlowChart"
import SalesBarChart from "../components/charts/SalesBarChart"
import DonutChart from "../components/charts/DonutChart"
import { useOrders } from "../context/OrdersContext"
import { useMembers } from "../context/MembersContext"
import { useProducts } from "../context/ProductsContext"
import { useLocalStorage } from "../hooks/useLocalStorage"
import {
  EXPENSE_CATEGORIES,
  PLANS,
  SETTINGS,
  planById,
  seedExpenses,
} from "../lib/mockData"
import { formatDate, formatMoney, formatNumber } from "../lib/format"
import {
  expenseBreakdown,
  memberStatusBreakdown,
  planRevenueBreakdown,
  reportSummary,
  retentionStats,
  revenueTrend,
  topProducts,
} from "../lib/analytics"
import { exportReportExcel } from "../lib/exportExcel"
import { reportPdf } from "../lib/exportPdf"

const RANGE_OPTIONS = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
]

const gridV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const cardV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

function pct(n) {
  return Math.round((n || 0) * 100) + "%"
}

function dotStyle(color) {
  return { backgroundColor: color }
}

export default function Reports() {
  const { orders } = useOrders()
  const { members } = useMembers()
  const { products } = useProducts()
  const [expenses] = useLocalStorage("expenses", seedExpenses())
  const { toast } = useToast()

  const [range, setRange] = useState("monthly")

  const summary = useMemo(
    () => reportSummary(orders, members, expenses, range),
    [orders, members, expenses, range],
  )
  const trend = useMemo(
    () => revenueTrend(orders, expenses, range),
    [orders, expenses, range],
  )
  const retention = useMemo(() => retentionStats(members), [members])
  const statusData = useMemo(() => memberStatusBreakdown(members), [members])
  const planRev = useMemo(() => planRevenueBreakdown(members, PLANS), [members])
  const expenseData = useMemo(
    () => expenseBreakdown(expenses, EXPENSE_CATEGORIES),
    [expenses],
  )
  const topItems = useMemo(() => topProducts(orders, products, 6), [orders, products])

  const rangeLabel = useMemo(
    () => RANGE_OPTIONS.find((o) => o.value === range)?.label || "Monthly",
    [range],
  )

  const planBars = useMemo(
    () => planRev.map((p) => ({ label: p.name, value: p.revenue, color: p.color })),
    [planRev],
  )

  const trendTotals = trend.reduce(
    (acc, d) => {
      acc.income += d.income
      acc.expense += d.expense
      return acc
    },
    { income: 0, expense: 0 },
  )

  const kpis = [
    { icon: TrendingUp, label: "Revenue", value: formatMoney(summary.revenue), tone: "text-text" },
    { icon: Wallet, label: "Net profit", value: formatMoney(summary.net), tone: summary.net >= 0 ? "text-[color:var(--success)]" : "text-[color:var(--danger)]" },
    { icon: Receipt, label: "Orders", value: formatNumber(summary.orderCount), tone: "text-text" },
    { icon: Users, label: "New members", value: formatNumber(summary.newMembers), tone: "text-text" },
  ]

  function buildReport() {
    return {
      title: rangeLabel + " performance report",
      fileName: "gymflow-" + range + "-report.xlsx",
      summary: [
        { Metric: "Range", Value: rangeLabel },
        { Metric: "Revenue", Value: formatMoney(summary.revenue) },
        { Metric: "Expenses", Value: formatMoney(summary.spend) },
        { Metric: "Net profit", Value: formatMoney(summary.net) },
        { Metric: "Orders", Value: summary.orderCount },
        { Metric: "Avg order", Value: formatMoney(summary.avgOrder) },
        { Metric: "New members", Value: summary.newMembers },
        { Metric: "Retention rate", Value: pct(retention.retentionRate) },
        { Metric: "Churn rate", Value: pct(retention.churnRate) },
      ],
      trend,
      members: members.map((m) => ({
        Name: m.name,
        Plan: planById(m.plan).name,
        Status: m.status,
        Joined: formatDate(m.start),
        Renews: formatDate(m.end),
        Visits: m.visits || 0,
      })),
      expenses: expenses.map((x) => ({
        Label: x.label,
        Category: x.category,
        Amount: x.amount,
        Date: formatDate(x.date),
      })),
    }
  }

  function onExportExcel() {
    exportReportExcel(buildReport())
    toast({ title: "Excel exported", description: "gymflow-" + range + "-report.xlsx", type: "success" })
  }

  function onExportPdf() {
    reportPdf(buildReport(), SETTINGS)
    toast({ title: "PDF exported", description: rangeLabel + " report", type: "success" })
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Analytics</p>
          <h1 className="display text-2xl font-semibold leading-tight">Statistics &amp; Reports</h1>
          <p className="mt-1 text-sm text-text-2">
            Performance across your selected time range, with one-click export.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" onClick={onExportExcel}>
            <FileSpreadsheet className="h-4 w-4" />
            Excel
          </Button>
          <Button variant="outline" onClick={onExportPdf}>
            <FileText className="h-4 w-4" />
            PDF
          </Button>
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented options={RANGE_OPTIONS} value={range} onChange={setRange} />
        <Badge tone="blue" dot>
          {rangeLabel} view
        </Badge>
      </div>

      <motion.div
        variants={gridV}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {kpis.map((k) => {
          const Icon = k.icon
          return (
            <motion.div key={k.label} variants={cardV}>
              <GlassCard className="p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-bg-2 text-text-2">
                  <Icon className="h-4 w-4" />
                </span>
                <p className={"mt-3 text-xl font-semibold tabular " + k.tone}>{k.value}</p>
                <p className="text-sm text-text-2">{k.label}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
        <GlassCard className="p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-text">Revenue vs expense</p>
              <p className="text-xs text-text-3">{rangeLabel} trend</p>
            </div>
            <div className="flex items-center gap-4 text-xs">
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--success)]" />
                <span className="text-text-2">Income {formatMoney(trendTotals.income)}</span>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[color:var(--danger)]" />
                <span className="text-text-2">Expense {formatMoney(trendTotals.expense)}</span>
              </span>
            </div>
          </div>
          <CashFlowChart data={trend} />
        </GlassCard>

        <GlassCard className="p-5">
          <div className="mb-1 flex items-center gap-2">
            <Repeat className="h-4 w-4 text-text-2" />
            <p className="text-sm font-semibold text-text">Retention</p>
          </div>
          <p className="mb-4 text-xs text-text-3">Membership health</p>
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="text-sm text-text-2">Retention rate</span>
              <span className="text-2xl font-semibold text-[color:var(--success)]">{pct(retention.retentionRate)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-2">Churn rate</span>
              <span className="tabular text-[color:var(--danger)]">{pct(retention.churnRate)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-2">Avg visits / member</span>
              <span className="tabular text-text">{formatNumber(retention.avgVisits)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-2">Total members</span>
              <span className="tabular text-text">{formatNumber(retention.total)}</span>
            </div>
          </div>
          <div className="mt-4 border-t border-border pt-4">
            <SalesBarChart data={statusData} />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-text">Revenue by plan</p>
          <p className="mb-4 text-xs text-text-3">Estimated monthly recurring revenue</p>
          <SalesBarChart data={planBars} />
        </GlassCard>

        <GlassCard className="p-5">
          <p className="text-sm font-semibold text-text">Expense breakdown</p>
          <p className="mb-2 text-xs text-text-3">By category</p>
          {expenseData.length ? (
            <>
              <DonutChart data={expenseData} prefix="$" />
              <div className="mt-4 space-y-2">
                {expenseData.map((c) => (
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

      <GlassCard className="p-5">
        <div className="mb-4 flex items-center gap-2">
          <Activity className="h-4 w-4 text-text-2" />
          <p className="text-sm font-semibold text-text">Top products</p>
        </div>
        {topItems.length ? (
          <div className="space-y-3">
            {topItems.map((p, i) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className="w-5 text-sm tabular text-text-3">{i + 1}</span>
                <span className="text-lg">{p.emoji}</span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-text">{p.name}</p>
                  <p className="text-xs text-text-3">{formatNumber(p.qty)} sold</p>
                </div>
                <span className="tabular text-sm text-text">{formatMoney(p.revenue)}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="py-6 text-center text-sm text-text-3">No sales yet.</p>
        )}
      </GlassCard>
    </div>
  )
}
