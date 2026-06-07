import { forwardRef } from "react"
import { cn } from "../../lib/cn.js"

export const Input = forwardRef(function Input(
  { className, icon: Icon, ...props },
  ref,
) {
  return (
    <div className="relative">
      {Icon ? (
        <Icon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-3" />
      ) : null}
      <input
        ref={ref}
        className={cn(
          "h-10 w-full rounded-xl surface px-3 text-sm text-text placeholder:text-text-3 outline-none transition focus:border-border-strong focus:shadow-sm",
          Icon && "pl-9",
          className,
        )}
        {...props}
      />
    </div>
  )
})

export function Label({ className, children, ...props }) {
  return (
    <label
      className={cn("mb-1.5 block text-sm font-medium text-text-2", className)}
      {...props}
    >
      {children}
    </label>
  )
}

export function Field({ label, children, className }) {
  return (
    <div className={cn("", className)}>
      {label ? <Label>{label}</Label> : null}
      {children}
    </div>
  )
}
