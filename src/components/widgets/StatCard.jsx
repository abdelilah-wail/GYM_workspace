import { motion } from "framer-motion"
import { ArrowDownRight, ArrowUpRight } from "lucide-react"
import { useCountUp } from "../../hooks/useCountUp"

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0 },
}

const itemTransition = { duration: 0.4, ease: [0.22, 1, 0.36, 1] }

const TONES = {
  accent: "bg-accent text-accent-contrast",
  success: "text-[color:var(--success)] bg-[var(--success-bg)]",
  warning: "text-[color:var(--warning)] bg-[var(--warning-bg)]",
  danger: "text-[color:var(--danger)] bg-[var(--danger-bg)]",
  info: "text-[color:var(--info)] bg-[var(--info-bg)]",
}

const GLOW = {
  accent: "rgba(var(--accent-rgb, 139,92,246), 0.28)",
  success: "rgba(var(--success-rgb, 34,197,94), 0.22)",
  warning: "rgba(var(--warning-rgb, 234,179,8), 0.22)",
  danger: "rgba(var(--danger-rgb, 239,68,68), 0.22)",
  info: "rgba(var(--info-rgb, 99,102,241), 0.22)",
}

export default function StatCard({
  icon: Icon,
  label,
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  delta = 0,
  tone = "info",
}) {
  const animated = useCountUp(value, { decimals })
  const formatted = animated.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
  const positive = delta >= 0
  const Arrow = positive ? ArrowUpRight : ArrowDownRight
  const trendClass = positive
    ? "text-[color:var(--success)]"
    : "text-[color:var(--danger)]"

  const glowColor = GLOW[tone] || GLOW.info

  return (
    <motion.div
      variants={itemVariants}
      transition={itemTransition}
      whileHover="hovered"
      className="surface group relative rounded-2xl border border-border p-5 shadow-sm cursor-default overflow-hidden"
      style={{ willChange: "transform" }}
    >
      {/* Tone-colored glow behind card on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl"
        variants={{
          hovered: {
            boxShadow: `0 0 0 1px ${glowColor}, 0 16px 40px -8px ${glowColor}`,
          },
        }}
        initial={{ boxShadow: "0 0 0 0px transparent" }}
        transition={{ duration: 0.3 }}
      />

      {/* Shimmer overlay */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0"
        variants={{ hovered: { opacity: 1 } }}
        transition={{ duration: 0.3 }}
        style={{
          background:
            "radial-gradient(ellipse at 25% 15%, rgba(255,255,255,0.07) 0%, transparent 65%)",
        }}
      />

      {/* Card content: lift + scale */}
      <motion.div
        className="relative z-10"
        variants={{
          hovered: { y: -5, scale: 1.02 },
        }}
        transition={{ type: "spring", stiffness: 280, damping: 20 }}
      >
        <div className="flex items-center justify-between">
          {/* Icon: scale + tilt */}
          <motion.span
            className={"grid h-10 w-10 place-items-center rounded-xl " + (TONES[tone] || TONES.info)}
            variants={{
              hovered: { scale: 1.2, rotate: -8 },
            }}
            transition={{ type: "spring", stiffness: 380, damping: 16 }}
          >
            {Icon ? <Icon className="h-5 w-5" /> : null}
          </motion.span>

          <span className={"inline-flex items-center gap-0.5 text-xs font-medium " + trendClass}>
            <Arrow className="h-3.5 w-3.5" />
            {Math.abs(delta)}%
          </span>
        </div>

        {/* Value: subtle scale on hover */}
        <motion.p
          className="mt-4 text-2xl font-semibold tracking-tight text-text tabular"
          variants={{
            hovered: { scale: 1.05, x: 1 },
          }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
        >
          {prefix}
          {formatted}
          {suffix}
        </motion.p>

        <p className="mt-1 text-sm text-text-2">{label}</p>
      </motion.div>
    </motion.div>
  )
}
