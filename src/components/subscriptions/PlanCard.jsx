import { motion } from "framer-motion"
import { Crown } from "lucide-react"
import { Badge, GlassCard } from "../ui"
import { formatMoney } from "../../lib/format"

const cardV = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

export default function PlanCard({ plan, count, revenue, share, popular }) {
  const accent = { backgroundColor: plan.color }
  const tint = { backgroundColor: plan.color + "1f", color: plan.color }
  const priceLabel = plan.duration ? formatMoney(plan.price) : "Custom"
  const perLabel = plan.duration
    ? plan.duration === 1
      ? "per month"
      : "per " + plan.duration + " months"
    : "flexible term"

  return (
    <motion.div variants={cardV}>
      <GlassCard hover className="relative overflow-hidden p-5">
        <span style={accent} className="absolute inset-x-0 top-0 h-1" />
        <div className="flex items-center justify-between">
          <span
            style={tint}
            className="grid h-10 w-10 place-items-center rounded-xl text-sm font-semibold"
          >
            {plan.name.charAt(0)}
          </span>
          {popular ? (
            <Badge tone="amber">
              <Crown className="h-3 w-3" />
              Most popular
            </Badge>
          ) : null}
        </div>
        <p className="mt-4 text-sm text-text-2">{plan.name}</p>
        <p className="mt-1 text-2xl font-semibold tabular text-text">{priceLabel}</p>
        <p className="text-xs text-text-3">{perLabel}</p>
        <div className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="text-text-3">Members</span>
            <span className="font-medium tabular text-text">{count}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-3">Monthly revenue</span>
            <span className="font-medium tabular text-text">{formatMoney(revenue)}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-text-3">Share</span>
            <span className="font-medium tabular text-text">{share}%</span>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  )
}
