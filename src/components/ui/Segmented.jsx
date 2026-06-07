import { useId } from "react"
import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

const transition = { type: "spring", stiffness: 380, damping: 32 }

export function Segmented({ options = [], value, onChange, className }) {
  const id = useId()
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-xl bg-bg-2 p-1",
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange?.(opt.value)}
            className={cn(
              "relative rounded-lg px-3 py-1.5 text-sm font-medium transition-colors",
              active ? "text-text" : "text-text-2 hover:text-text",
            )}
          >
            {active ? (
              <motion.span
                layoutId={`seg-${id}`}
                className="absolute inset-0 rounded-lg bg-card shadow-sm"
                transition={transition}
              />
            ) : null}
            <span className="relative z-10">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
