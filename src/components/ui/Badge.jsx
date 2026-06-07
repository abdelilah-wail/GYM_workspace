import { cn } from "../../lib/cn.js"

const TONES = {
  gray: "bg-bg-2 text-text-2",
  green: "bg-[var(--success-bg)] text-[color:var(--success)]",
  amber: "bg-[var(--warning-bg)] text-[color:var(--warning)]",
  red: "bg-[var(--danger-bg)] text-[color:var(--danger)]",
  blue: "bg-[var(--info-bg)] text-[color:var(--info)]",
}

export function Badge({ tone = "gray", dot = false, className, children }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONES[tone],
        className,
      )}
    >
      {dot ? <span className="h-1.5 w-1.5 rounded-full bg-current" /> : null}
      {children}
    </span>
  )
}
