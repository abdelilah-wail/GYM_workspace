import { cn } from "../../lib/cn.js"

/**
 * Primary surface card. Use `glass` for the frosted variant (sidebar/topbar),
 * or the default solid surface for content cards. `hover` adds a soft lift.
 */
export function GlassCard({
  className,
  glass = false,
  hover = false,
  children,
  ...props
}) {
  return (
    <div
      className={cn(
        glass ? "glass" : "surface",
        "rounded-2xl shadow-sm",
        hover && "transition duration-300 hover:-translate-y-0.5 hover:shadow-lg",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
