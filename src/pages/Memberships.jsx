import { useMemo } from "react"
import { motion } from "framer-motion"
import { CreditCard, Crown, TrendingUp, Users } from "lucide-react"
import { GlassCard } from "../components/ui"
import DonutChart from "../components/charts/DonutChart"
import SalesBarChart from "../components/charts/SalesBarChart"
import PlanCard from "../components/subscriptions/PlanCard"
import { useMembers } from "../context/MembersContext"
import { PLANS } from "../lib/mockData"
import { formatMoney } from "../lib/format"
import { planDistribution, planRevenueBreakdown } from "../lib/analytics"

const gridV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const chipV = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
}

export default function Memberships() {
  const { members } = useMembers()

  const distribution = useMemo(() => planDistribution(members, PLANS), [members])
  const revenue = useMemo(() => planRevenueBreakdown(members, PLANS), [members])

  const totalActive = members.filter((m) => m.status !== "suspended").length
  const totalMrr = revenue.reduce((sum, r) => sum + r.revenue, 0)

  const popular = useMemo(
    () =>
      distribution.reduce(
        (best, cur) => (cur.value > (best ? best.value : 0) ? cur : best),
        null,
      ),
    [distribution],
  )

  const countByPlan = useMemo(() => {
    const map = {}
    members.forEach((m) => {
      map[m.plan] = (map[m.plan] || 0) + 1
    })
    return map
  }, [members])

  const revByPlan = useMemo(() => {
    const map = {}
    revenue.forEach((r) => {
      map[r.id] = r.revenue
    })
    return map
  }, [revenue])

  const barData = revenue.map((r) => ({
    label: r.name.split(" ")[0],
    value: r.revenue,
    color: r.color,
  }))

  const summary = [
    { icon: CreditCard, label: "Active plans", value: String(distribution.length) },
    { icon: Users, label: "Subscribed members", value: String(totalActive) },
    { icon: TrendingUp, label: "Monthly recurring", value: formatMoney(totalMrr) },
    { icon: Crown, label: "Most popular", value: popular ? popular.name : "—" },
  ]

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Plans</p>
          <h1 className="display text-2xl font-semibold leading-tight">Memberships</h1>
          <p className="mt-1 text-sm text-text-2">
            Subscription tiers, plan distribution, and recurring revenue.
          </p>
        </div>
      </header>

      <motion.div
        variants={gridV}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {summary.map((s) => {
          const Icon = s.icon
          return (
            <motion.div key={s.label} variants={chipV}>
              <GlassCard className="p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-bg-2 text-text-2">
                  <Icon className="h-4 w-4" />
                </span>
                <p className="mt-3 truncate text-xl font-semibold tabular text-text">
                  {s.value}
                </p>
                <p className="text-sm text-text-2">{s.label}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <GlassCard className="p-5">
          <div className="mb-4">
            <p className="text-sm font-semibold text-text">Plan distribution</p>
            <p className="text-xs text-text-3">Members per plan</p>
          </div>
          {distribution.length ? (
            <DonutChart data={distribution} />
          ) : (
            <p className="py-10 text-center text-sm text-text-3">
              No active subscriptions yet.
            </p>
          )}
        </GlassCard>

        <GlassCard className="p-5">
          <div className="mb-4">
            <p className="text-sm font-semibold text-text">Revenue per plan</p>
            <p className="text-xs text-text-3">Estimated monthly recurring ($)</p>
          </div>
          <SalesBarChart data={barData} />
        </GlassCard>
      </div>

      <div>
        <p className="mb-3 text-sm font-semibold text-text">Plan catalog</p>
        <motion.div
          variants={gridV}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          {PLANS.map((plan) => {
            const count = countByPlan[plan.id] || 0
            const share = members.length
              ? Math.round((count / members.length) * 100)
              : 0
            return (
              <PlanCard
                key={plan.id}
                plan={plan}
                count={count}
                revenue={revByPlan[plan.id] || 0}
                share={share}
                popular={popular ? popular.id === plan.id : false}
              />
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}
