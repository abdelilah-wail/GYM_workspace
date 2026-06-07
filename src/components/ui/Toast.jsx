import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
  XCircle,
} from "lucide-react"
import { cn } from "../../lib/cn.js"

const ToastContext = createContext(null)

export function useToast() {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error("useToast must be used within a <ToastProvider>")
  return ctx
}

const ICONS = {
  success: CheckCircle2,
  info: Info,
  warning: AlertTriangle,
  danger: XCircle,
}
const COLORS = {
  success: "text-[color:var(--success)]",
  info: "text-[color:var(--info)]",
  warning: "text-[color:var(--warning)]",
  danger: "text-[color:var(--danger)]",
}
const toastV = {
  hidden: { opacity: 0, y: -12, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, x: 40, scale: 0.97 },
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const toast = useCallback(
    (opts) => {
      const id = Math.random().toString(36).slice(2)
      const base = typeof opts === "string" ? { title: opts } : opts
      const next = { id, type: "success", duration: 3500, ...base }
      setToasts((prev) => [...prev, next])
      if (next.duration) setTimeout(() => dismiss(id), next.duration)
      return id
    },
    [dismiss],
  )

  const value = useMemo(() => ({ toast, dismiss }), [toast, dismiss])

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-[60] flex w-80 max-w-[calc(100vw-2rem)] flex-col gap-2">
        <AnimatePresence initial={false}>
          {toasts.map((t) => {
            const Icon = ICONS[t.type] || Info
            return (
              <motion.div
                key={t.id}
                layout
                variants={toastV}
                initial="hidden"
                animate="show"
                exit="exit"
                className="surface flex gap-3 rounded-xl p-3 shadow-lg"
              >
                <Icon className={cn("mt-0.5 h-5 w-5 shrink-0", COLORS[t.type])} />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{t.title}</p>
                  {t.description ? (
                    <p className="mt-0.5 text-xs text-text-2">{t.description}</p>
                  ) : null}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="text-text-3 transition hover:text-text"
                  aria-label="Dismiss"
                >
                  <X className="h-4 w-4" />
                </button>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  )
}
