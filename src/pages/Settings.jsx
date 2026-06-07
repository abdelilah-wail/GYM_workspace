import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  Bell,
  Building2,
  Check,
  Database,
  Globe,
  Moon,
  Palette,
  RotateCcw,
  Sun,
} from "lucide-react"
import {
  Badge,
  Button,
  Field,
  GlassCard,
  Input,
  Segmented,
  Select,
  useToast,
} from "../components/ui"
import { useTheme } from "../hooks/useTheme"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { SETTINGS } from "../lib/mockData"

const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
]

const CURRENCIES = [
  { code: "USD", label: "US Dollar ($)" },
  { code: "EUR", label: "Euro (€)" },
  { code: "GBP", label: "British Pound (£)" },
  { code: "DZD", label: "Algerian Dinar (DA)" },
  { code: "AED", label: "UAE Dirham (AED)" },
]

const NOTIF_DEFAULTS = {
  lowStock: true,
  renewals: true,
  dailySummary: false,
  newSignups: true,
}

const NOTIF_ITEMS = [
  { key: "lowStock", label: "Low-stock alerts", description: "Warn when inventory drops below its minimum." },
  { key: "renewals", label: "Membership renewals", description: "Remind me when a member is about to expire." },
  { key: "newSignups", label: "New sign-ups", description: "Notify me whenever a new member joins." },
  { key: "dailySummary", label: "Daily summary", description: "A morning digest of revenue and activity." },
]

const gridV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
}
const cardV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

function SectionCard({ icon: Icon, title, description, children, className }) {
  return (
    <motion.div variants={cardV} className={className}>
      <GlassCard className="p-5 sm:p-6">
        <div className="mb-5 flex items-start gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bg-2 text-text-2">
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-text">{title}</p>
            {description ? <p className="text-xs text-text-3">{description}</p> : null}
          </div>
        </div>
        {children}
      </GlassCard>
    </motion.div>
  )
}

function Toggle({ checked, onChange, label, description }) {
  return (
    <button
      type="button"
      onClick={onChange}
      className="flex w-full items-center justify-between gap-4 border-t border-border py-3 text-left first:border-t-0 first:pt-0"
    >
      <span className="min-w-0">
        <span className="block text-sm font-medium text-text">{label}</span>
        {description ? <span className="block text-xs text-text-3">{description}</span> : null}
      </span>
      <span
        className={
          "relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors " +
          (checked ? "bg-[color:var(--success)]" : "border border-border bg-bg-2")
        }
      >
        <span
          className={
            "inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform " +
            (checked ? "translate-x-6" : "translate-x-1")
          }
        />
      </span>
    </button>
  )
}

export default function Settings() {
  const { theme, setTheme } = useTheme()
  const { toast } = useToast()
  const [settings, setSettings] = useLocalStorage("settings", SETTINGS)
  const [notifs, setNotifs] = useLocalStorage("notifications", NOTIF_DEFAULTS)
  const [form, setForm] = useState(settings)

  const dirty = useMemo(
    () => JSON.stringify(form) !== JSON.stringify(settings),
    [form, settings],
  )

  function setField(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function saveProfile() {
    setSettings(form)
    toast({ title: "Settings saved", description: "Your gym profile has been updated.", type: "success" })
  }

  function resetProfile() {
    setForm(settings)
  }

  function toggleNotif(key) {
    setNotifs((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  function resetDemoData() {
    if (typeof window === "undefined") return
    const confirmed = window.confirm(
      "Reset all demo data? This restores members, products, orders, and expenses to their defaults.",
    )
    if (!confirmed) return
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith("gf:"))
      .forEach((k) => window.localStorage.removeItem(k))
    window.location.reload()
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Configuration</p>
          <h1 className="display text-2xl font-semibold leading-tight">Settings</h1>
          <p className="mt-1 text-sm text-text-2">
            Manage your gym profile, appearance, and notification preferences.
          </p>
        </div>
        <Badge tone="green" dot>
          All systems operational
        </Badge>
      </header>

      <motion.div
        variants={gridV}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-4 lg:grid-cols-2"
      >
        <SectionCard
          icon={Building2}
          title="Gym profile"
          description="Shown on receipts, reports, and the dashboard."
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Gym name" className="sm:col-span-2">
              <Input value={form.gymName} onChange={(e) => setField("gymName", e.target.value)} placeholder="GYMFLOW PRO" />
            </Field>
            <Field label="Location" className="sm:col-span-2">
              <Input value={form.location} onChange={(e) => setField("location", e.target.value)} placeholder="Downtown Flagship" />
            </Field>
            <Field label="Email">
              <Input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} placeholder="front-desk@gym.pro" />
            </Field>
            <Field label="Phone">
              <Input value={form.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="+1 202 555 0100" />
            </Field>
          </div>
          <div className="mt-5 flex items-center justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={resetProfile} disabled={!dirty}>
              Discard
            </Button>
            <Button size="sm" onClick={saveProfile} disabled={!dirty}>
              <Check className="h-4 w-4" />
              Save changes
            </Button>
          </div>
        </SectionCard>

        <SectionCard
          icon={Palette}
          title="Appearance"
          description="Switch between light and dark themes."
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-sm text-text-2">
                {theme === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                Theme
              </span>
              <Segmented options={THEME_OPTIONS} value={theme} onChange={setTheme} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme("light")}
                className={
                  "rounded-2xl border p-4 text-left transition " +
                  (theme === "light" ? "border-border-strong shadow-sm" : "border-border")
                }
              >
                <div className="mb-3 h-16 rounded-xl border border-[#EAEAEA] bg-white" />
                <span className="text-sm font-medium text-text">Light</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme("dark")}
                className={
                  "rounded-2xl border p-4 text-left transition " +
                  (theme === "dark" ? "border-border-strong shadow-sm" : "border-border")
                }
              >
                <div className="mb-3 h-16 rounded-xl border border-[#222222] bg-[#090909]" />
                <span className="text-sm font-medium text-text">Dark</span>
              </button>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          icon={Bell}
          title="Notifications"
          description="Choose what GYMFLOW PRO should alert you about."
        >
          <div>
            {NOTIF_ITEMS.map((item) => (
              <Toggle
                key={item.key}
                label={item.label}
                description={item.description}
                checked={!!notifs[item.key]}
                onChange={() => toggleNotif(item.key)}
              />
            ))}
          </div>
        </SectionCard>

        <SectionCard
          icon={Globe}
          title="Localization"
          description="Set the currency used across the app."
        >
          <Field label="Currency">
            <Select value={form.currency} onChange={(e) => setField("currency", e.target.value)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </Select>
          </Field>
          <p className="mt-3 text-xs text-text-3">
            Save from the gym profile card to persist your localization choice.
          </p>
        </SectionCard>

        <SectionCard
          icon={Database}
          title="Data management"
          description="Reset the demo workspace to its seeded defaults."
          className="lg:col-span-2"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="max-w-xl text-sm text-text-2">
              This clears members, products, orders, and expenses stored in your browser and reloads
              the original sample data. Your theme preference is kept.
            </p>
            <Button variant="danger" size="sm" onClick={resetDemoData}>
              <RotateCcw className="h-4 w-4" />
              Reset demo data
            </Button>
          </div>
        </SectionCard>
      </motion.div>
    </div>
  )
}
