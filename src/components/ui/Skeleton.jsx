import { cn } from "../../lib/cn.js"

const shimmerStyle = {
  background:
    "linear-gradient(90deg, transparent 0%, rgba(150,150,150,0.14) 50%, transparent 100%)",
  backgroundSize: "200% 100%",
}

export function Skeleton({ className }) {
  return (
    <div className={cn("relative overflow-hidden rounded-lg bg-bg-2", className)}>
      <div className="absolute inset-0 animate-shimmer" style={shimmerStyle} />
    </div>
  )
}
