import { Minus, Plus } from "lucide-react"
import { cn } from "../../lib/cn.js"

export function QuantitySelector({
  value = 0,
  onChange,
  min = 0,
  max = Infinity,
  className,
}) {
  const dec = () => onChange?.(Math.max(min, value - 1))
  const inc = () => onChange?.(Math.min(max, value + 1))

  return (
    <div className={cn("inline-flex items-center rounded-xl surface", className)}>
      <button
        type="button"
        onClick={dec}
        disabled={value <= min}
        className="grid h-9 w-9 place-items-center text-text-2 transition hover:text-text disabled:opacity-40"
        aria-label="Decrease"
      >
        <Minus className="h-4 w-4" />
      </button>
      <span className="w-9 text-center text-sm font-medium tabular">{value}</span>
      <button
        type="button"
        onClick={inc}
        disabled={value >= max}
        className="grid h-9 w-9 place-items-center text-text-2 transition hover:text-text disabled:opacity-40"
        aria-label="Increase"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  )
}
