import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"
import {
  Eye, EyeOff, Lock, User, ArrowRight,
  ShieldCheck, Users, BarChart3, Package, CreditCard,
  Zap, Heart,
} from "lucide-react"
import { useAuth } from "../hooks/useAuth"
import loginImg from "../assets/login.png"

/* ─────────────────────────────────────────────────────────────
   Animation helpers
───────────────────────────────────────────────────────────── */
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] },
  }),
}

/* ─────────────────────────────────────────────────────────────
   Static data
───────────────────────────────────────────────────────────── */
const FEATURES = [
  { icon: Users,      title: "Member Management",       desc: "Organize members and track progress." },
  { icon: BarChart3,  title: "Sales & Revenue",          desc: "Increase revenue and analyze growth." },
  { icon: Package,    title: "Inventory Management",     desc: "Track stock and manage products." },
  { icon: CreditCard, title: "Subscriptions & Billing",  desc: "Automate billing and renewals." },
]

const STATS = [
  { icon: ShieldCheck, value: "10K+",  label: "Gyms Managed" },
  { icon: Zap,         value: "500K+", label: "Active Members" },
  { icon: Heart,       value: "98%",   label: "Customer Satisfaction" },
]

/* ─────────────────────────────────────────────────────────────
   Component
───────────────────────────────────────────────────────────── */
export default function Login() {
  const { login, error, setError } = useAuth()
  const navigate = useNavigate()

  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPass, setShowPass] = useState(false)
  const [remember, setRemember] = useState(true)
  const [loading, setLoading] = useState(false)

  const handleChange = (setter) => (e) => {
    if (error) setError("")
    setter(e.target.value)
  }

  const onSubmit = (e) => {
    e.preventDefault()
    setLoading(true)
    const ok = login({ username, password, remember })
    setLoading(false)
    if (ok) navigate("/", { replace: true })
  }

  return (
    <div className="flex min-h-screen w-full overflow-hidden" style={{ background: "#050505" }}>

      {/* ══════════════════════════════════════════════
          LEFT COLUMN — background image + overlays
      ══════════════════════════════════════════════ */}
      <div
        className="relative hidden lg:flex lg:w-[55%] flex-col justify-between overflow-hidden"
        style={{
          backgroundImage: `url(${loginImg})`,
          backgroundSize: "cover",
          backgroundPosition: "right center",
        }}
      >
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.20) 60%, rgba(0,0,0,0.60) 100%)",
          }}
        />

        {/* Bottom-left gradient fade */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{ background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)" }}
        />

        {/* Content */}
        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          {/* Top spacer (logo lives in the image itself) */}
          <div />

          {/* Hero copy */}
          <motion.div
            className="max-w-sm space-y-6"
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08 } } }}
          >
            <motion.div variants={fadeUp} custom={0}>
              <h1 className="text-4xl font-bold leading-snug text-white">
                Run your gym{" "}
                <span
                  style={{
                    background: "linear-gradient(90deg, #f5d08a 0%, #d4943a 60%, #b87333 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  like a flagship store.
                </span>
              </h1>
              <p className="mt-3 text-base leading-relaxed text-white/60">
                Manage members, subscriptions, point of sale,<br />
                inventory, and revenue — all in one<br />
                powerful platform.
              </p>
            </motion.div>

            {/* Feature list */}
            <motion.ul variants={fadeUp} custom={1} className="space-y-3">
              {FEATURES.map(({ icon: Icon, title, desc }) => (
                <li key={title} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                    style={{
                      background: "rgba(255,255,255,0.06)",
                      border: "1px solid rgba(255,255,255,0.10)",
                    }}
                  >
                    <Icon className="h-4 w-4 text-amber-400" />
                  </span>
                  <div>
                    <p className="text-base font-semibold text-white">{title}</p>
                    <p className="text-sm text-white/50">{desc}</p>
                  </div>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Bottom status */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="flex items-center gap-2 text-xs text-white/50"
          >
            <ShieldCheck className="h-4 w-4 text-amber-400/70" />
            Secure access — authorized staff only.
          </motion.div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════
          RIGHT COLUMN — login form + stats
      ══════════════════════════════════════════════ */}
      <div
        className="relative flex w-full flex-col items-center justify-center lg:w-[45%]"
        style={{ background: "#090909" }}
      >
        {/* Ambient gold glow — bottom right */}
        <div
          className="pointer-events-none absolute bottom-0 right-0"
          style={{
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(184,115,51,0.12) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        {/* Decorative top-right golden waves SVG */}
        <svg
          className="pointer-events-none absolute right-0 top-0"
          width="260"
          height="260"
          viewBox="0 0 260 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M260 0 C200 60, 140 20, 160 100 S80 200, 160 260"
            stroke="url(#g1)"
            strokeWidth="1"
            opacity="0.4"
          />
          <path
            d="M260 30 C210 80, 150 40, 175 120 S90 210, 180 260"
            stroke="url(#g1)"
            strokeWidth="0.6"
            opacity="0.25"
          />
          <path
            d="M260 60 C220 100, 165 65, 185 140 S100 225, 200 260"
            stroke="url(#g1)"
            strokeWidth="0.4"
            opacity="0.15"
          />
          <defs>
            <linearGradient id="g1" x1="260" y1="0" x2="160" y2="260" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#d4943a" />
              <stop offset="100%" stopColor="#f5d08a" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>

        {/* ── Login card ── */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full max-w-md px-6"
        >
          {/* Card shell */}
          <div
            className="rounded-2xl p-10"
            style={{
              background: "rgba(18,18,20,0.65)",
              border: "1px solid rgba(212,148,58,0.15)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.03) inset",
            }}
          >
            {/* Heading */}
            <div className="mb-7 space-y-1">
              <h2 className="text-3xl font-bold tracking-tight text-white">Welcome back</h2>
              <p className="text-base text-white/45">Sign in to your GYM PRO workspace.</p>
            </div>

            <form onSubmit={onSubmit} className="space-y-5">
              {/* Username */}
              <div className="space-y-1.5">
                <label htmlFor="username" className="text-sm font-medium text-white/75">
                  Username
                </label>
                <div className="relative">
                  <User
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  />
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={handleChange(setUsername)}
                    placeholder="user1"
                    className="h-11 w-full rounded-xl pl-10 pr-4 text-sm text-white placeholder:text-white/25 outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.09)",
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = "rgba(212,148,58,0.5)"
                      e.target.style.boxShadow = "0 0 0 3px rgba(212,148,58,0.08)"
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = "rgba(255,255,255,0.09)"
                      e.target.style.boxShadow = "none"
                    }}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="space-y-1.5">
                <label htmlFor="password" className="text-sm font-medium text-white/75">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                  />
                  <input
                    id="password"
                    type={showPass ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={handleChange(setPassword)}
                    placeholder="••••••••••"
                    className="h-11 w-full rounded-xl pl-10 pr-10 text-sm text-white placeholder:text-white/30 outline-none transition-all"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.09)",
                    }}
                    onFocus={e => {
                      e.target.style.borderColor = "rgba(212,148,58,0.5)"
                      e.target.style.boxShadow = "0 0 0 3px rgba(212,148,58,0.08)"
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = "rgba(255,255,255,0.09)"
                      e.target.style.boxShadow = "none"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(v => !v)}
                    aria-label={showPass ? "Hide password" : "Show password"}
                    className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                    style={{ color: "rgba(255,255,255,0.35)" }}
                    onMouseEnter={e => e.currentTarget.style.color = "rgba(255,255,255,0.75)"}
                    onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.35)"}
                  >
                    {showPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me + Forgot */}
              <div className="flex items-center justify-between pt-0.5">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-white/55 select-none">
                  <input
                    type="checkbox"
                    checked={remember}
                    onChange={e => setRemember(e.target.checked)}
                    className="h-4 w-4 rounded"
                    style={{ accentColor: "#d4943a" }}
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  className="text-sm font-medium transition-colors"
                  style={{ color: "#d4943a" }}
                  onMouseEnter={e => e.currentTarget.style.color = "#f5d08a"}
                  onMouseLeave={e => e.currentTarget.style.color = "#d4943a"}
                >
                  Forgot password?
                </button>
              </div>

              {/* Error banner */}
              {error && (
                <div
                  className="rounded-xl px-3 py-2.5 text-sm"
                  style={{
                    background: "rgba(239,68,68,0.12)",
                    border: "1px solid rgba(239,68,68,0.25)",
                    color: "#f87171",
                  }}
                >
                  {error}
                </div>
              )}

              {/* Sign in button */}
              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="relative mt-1 flex h-12 w-full items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-60"
                style={{
                  background: "linear-gradient(90deg, #c8882e 0%, #d4943a 40%, #e8b86d 100%)",
                  color: "#1a0e00",
                  boxShadow: "0 4px 24px rgba(212,148,58,0.30)",
                }}
                onMouseEnter={e => { if (!loading) e.currentTarget.style.opacity = "0.90" }}
                onMouseLeave={e => { e.currentTarget.style.opacity = "1" }}
              >
                {loading ? "Signing in…" : "Sign in"}
                {!loading && <ArrowRight className="h-4 w-4" />}
              </motion.button>
            </form>
          </div>

          {/* ── Statistics row ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 flex items-center justify-center gap-0"
          >
            {STATS.map(({ icon: Icon, value, label }, idx) => (
              <div key={label} className="flex items-center">
                {idx > 0 && (
                  <div
                    className="mx-5 w-px"
                    style={{ height: 32, background: "rgba(255,255,255,0.08)" }}
                  />
                )}
                <div className="flex flex-col items-center gap-1 text-center">
                  <div className="flex items-center gap-1.5">
                    <Icon className="h-4 w-4" style={{ color: "#d4943a" }} />
                    <span className="text-base font-bold text-white">{value}</span>
                  </div>
                  <span className="text-[11px] text-white/40">{label}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
