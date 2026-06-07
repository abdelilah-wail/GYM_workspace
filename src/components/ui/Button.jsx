import { motion } from "framer-motion"
import { cn } from "../../lib/cn.js"

const BASE =
  "inline-flex items-center justify-center font-medium select-none transition-colors duration-200 disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-none"

const VARIANTS = {
  primary: "bg-accent text-accent-contrast hover:opacity-90 shadow-sm",
  soft: "bg-bg-2 text-text border border-border hover:bg-card-2",
  ghost: "text-text-2 hover:text-text hover:bg-bg-2",
  outline: "border border-border text-text hover:bg-bg-2",
  danger: "bg-danger text-white hover:opacity-90 shadow-sm",
}

const SIZES = {
  sm: "h-8 px-3 text-sm gap-1.5 rounded-lg",
  md: "h-10 px-4 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-base gap-2 rounded-xl",
  icon: "h-10 w-10 rounded-xl",
  "icon-sm": "h-8 w-8 rounded-lg",
}

const tap = { scale: 0.97 }

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}) {
  return (
    <motion.button
      type={type}
      whileTap={tap}
      className={cn(BASE, VARIANTS[variant], SIZES[size], className)}
      {...props}
    />
  )
}
