import { useEffect, useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  CalendarClock,
  CreditCard,
  PackageX,
  Receipt,
  ShoppingCart,
  TrendingUp,
  UserCheck,
  Users,
} from "lucide-react"
import { GlassCard, Segmented, Skeleton } from "../components/ui"
import StatCard from "../components/widgets/StatCard"
import ActivityFeed from "../components/widgets/ActivityFeed"
import RevenueChart from "../components/charts/RevenueChart"
import GrowthChart from "../components/charts/GrowthChart"
import SalesBarChart from "../components/charts/SalesBarChart"
import DonutChart from "../components/charts/DonutChart"
import { useMembers } from "../context/MembersContext"
import { useProducts } from "../context/ProductsContext"
import { useOrders } from "../context/OrdersContext"
import { planById } from "../lib/mockData"
import { formatMoney } from "../lib/format"
import {
  membershipGrowth,
  recentActivity,
  revenueByDay,
  salesByCategory,
  topProducts,
} from "../lib/analytics"

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}

const rangeOptions = [
  { label: "14D", value: "14" },
  { label: "30D", value: "30" },
  { label: "45D", value: "45" },
]

const barPalette = [
  "var(--c1)",
  "var(--c2)",
  "var(--c3)",
  "var(--c4)",
  "var(--c5)",
  "var(--c6)",
]

export default function Dashboard() {
  const { members } = useMembers()
  const { products } = useProducts()
  const { orders, stats: orderStats } = useOrders()

  const [range, setRange] = useState("14")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 550)
    return () => clearTimeout(timer)
  }, [])

  const activeCount = members.filter((m) => m.status === "active").length
  const expiringCount = members.filter((m) => m.status === "expiring").length
  const lowStock = products.filter((p) => p.stock <= p.min).length

  const mrr = useMemo(() => {
    return members
      .filter((m) => m.status !== "suspended")
      .reduce((sum, m) => {
        const plan = planById(m.plan)
        return plan.duration ? sum + plan.price / plan.duration : sum
      }, 0)
  }, [members])

  const revenueData = useMemo(
    () => revenueByDay(orders, Number(range)),
    [orders, range],
  )
  const growthData = useMemo(() => membershipGrowth(members, 6), [members])
  const categoryData = useMemo(
    () => salesByCategory(orders, products),
    [orders, products],
  )
  const activity = useMemo(
    () => recentActivity(orders, members, 6),
    [orders, members],
  )
  const barData = useMemo(() => {
    return topProducts(orders, products, 6).map((t, i) => ({
      label: t.name.split(" ")[0],
      value: t.qty,
      color: barPalette[i % barPalette.length],
    }))
  }, [orders, products])

  const stats = [
    { icon: Users, label: "Total Members", value: members.length, tone: "info", delta: 8.2 },
    { icon: UserCheck, label: "Active Members", value: activeCount, tone: "success", delta: 4.6 },
    { icon: CalendarClock, label: "Expiring Soon", value: expiringCount, tone: "warning", delta: -2.1 },
    { icon: TrendingUp, label: "Monthly Recurring", value: Math.round(mrr), prefix: "$", tone: "accent", delta: 6.4 },
    { icon: ShoppingCart, label: "Product Sales", value: Math.round(orderStats.totalRevenue), prefix: "$", tone: "success", delta: 11.3 },
    { icon: Receipt, label: "Orders", value: orderStats.totalOrders, tone: "info", delta: 9 },
    { icon: CreditCard, label: "Avg Order Value", value: orderStats.avgOrder, prefix: "$", decimals: 2, tone: "accent", delta: 1.8 },
    { icon: PackageX, label: "Low Stock Items", value: lowStock, tone: "danger", delta: -3.5 },
  ]

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Overview</p>
          <h1 className="display text-2xl font-semibold leading-tight">
            Good to see you, User 1
          </h1>
          <p className="mt-1 text-sm text-text-2">
            Here is what is happening across your gym today.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-3">Today</span>
          <span className="rounded-xl border border-border bg-card px-3 py-1.5 text-sm font-semibold text-text tabular">
            {formatMoney(orderStats.todayRevenue)}
          </span>
        </div>
      </header>

      {loading ? (
        <StatGridSkeleton />
      ) : (
        <motion.div
          variants={gridVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 gap-4 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <StatCard key={s.label} {...s} />
          ))}
        </motion.div>
      )}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <ChartCard
          title="Revenue"
          subtitle="Daily product sales"
          className="xl:col-span-2"
          action={
            <Segmented options={rangeOptions} value={range} onChange={setRange} />
          }
          loading={loading}
        >
          <RevenueChart data={revenueData} />
        </ChartCard>

        <ChartCard title="Sales by category" subtitle="Revenue share" loading={loading}>
          <DonutChart data={categoryData} prefix="$" />
        </ChartCard>
      </div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <ChartCard title="Membership growth" subtitle="Last 6 months" loading={loading}>
          <GrowthChart data={growthData} />
        </ChartCard>

        <ChartCard title="Top products" subtitle="Units sold" loading={loading}>
          <SalesBarChart data={barData} />
        </ChartCard>

        <GlassCard className="p-5">
          <div className="mb-3">
            <p className="text-sm font-semibold text-text">Recent activity</p>
            <p className="text-xs text-text-3">Latest sales &amp; members</p>
          </div>
          {loading ? <FeedSkeleton /> : <ActivityFeed items={activity} />}
        </GlassCard>
      </div>
    </div>
  )
}

function ChartCard({ title, subtitle, action, children, className = "", loading }) {
  return (
    <GlassCard className={"p-5 " + className}>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-text">{title}</p>
          {subtitle ? <p className="text-xs text-text-3">{subtitle}</p> : null}
        </div>
        {action}
      </div>
      {loading ? <Skeleton className="h-[260px] w-full rounded-xl" /> : children}
    </GlassCard>
  )
}

function StatGridSkeleton() {
  const cells = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {cells.map((i) => (
        <div key={i} className="rounded-2xl border border-border bg-card p-5">
          <Skeleton className="h-10 w-10 rounded-xl" />
          <Skeleton className="mt-4 h-7 w-24 rounded-lg" />
          <Skeleton className="mt-2 h-4 w-20 rounded" />
        </div>
      ))}
    </div>
  )
}

function FeedSkeleton() {
  const rows = [0, 1, 2, 3, 4]
  return (
    <div className="space-y-3">
      {rows.map((i) => (
        <div key={i} className="flex items-center gap-3">
          <Skeleton className="h-9 w-9 rounded-full" />
          <div className="flex-1 space-y-1.5">
            <Skeleton className="h-3.5 w-3/4 rounded" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
        </div>
      ))}
    </div>
  )
}
