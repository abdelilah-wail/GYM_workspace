import { useEffect } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "../../lib/cn.js"

const scrimV = { hidden: { opacity: 0 }, show: { opacity: 1 } }
const panelV = { hidden: { x: "100%" }, show: { x: 0 }, exit: { x: "100%" } }
const transition = { duration: 0.32, ease: [0.22, 0.61, 0.36, 1] }

export function Drawer({
  open,
  onClose,
  title,
  children,
  footer,
  width = "max-w-md",
}) {
  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") onClose?.()
    }
    if (open) document.addEventListener("keydown", onKey)
    return () => document.removeEventListener("keydown", onKey)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open ? (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            variants={scrimV}
            initial="hidden"
            animate="show"
            exit="hidden"
            onClick={onClose}
          />
          <motion.aside
            className={cn(
              "absolute right-0 top-0 flex h-full w-full flex-col border-l border-border bg-card shadow-lg",
              width,
            )}
            variants={panelV}
            initial="hidden"
            animate="show"
            exit="exit"
            transition={transition}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h3 className="text-base font-semibold">{title}</h3>
              <button
                onClick={onClose}
                className="grid h-8 w-8 place-items-center rounded-lg text-text-3 transition hover:bg-bg-2 hover:text-text"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>
            {footer ? (
              <div className="border-t border-border px-5 py-4">{footer}</div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  )
}
