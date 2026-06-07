import { Search, Bell, Sun, Moon, Plus, LogOut } from "lucide-react"
import { useTheme } from "../../hooks/useTheme"
import { useAuth } from "../../hooks/useAuth"

export default function Topbar({ onQuickAction }) {
  const { isDark, toggleTheme } = useTheme()
  const { user, logout } = useAuth()

  const initials = String(user?.username || "U1").slice(0, 2).toUpperCase()

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-bg px-4 backdrop-blur-xl md:px-6">
      <div className="relative hidden max-w-md flex-1 items-center sm:flex">
        <Search className="pointer-events-none absolute left-3 h-4 w-4 text-text-3" />
        <input
          type="text"
          placeholder="Search members, products, orders…"
          className="h-10 w-full rounded-xl border border-border bg-card pl-9 pr-3 text-sm text-text outline-none transition-colors placeholder:text-text-3 focus:border-border-strong"
        />
      </div>

      <div className="flex-1 " />

      <button
        onClick={onQuickAction}
        className="hidden h-10 items-center gap-2 rounded-xl bg-accent px-3.5 text-sm font-medium text-accent-contrast shadow transition-all hover:opacity-90 active:scale-95 md:flex"
      >
        <Plus className="h-4 w-4" />
        Quick Add
      </button>

      <IconButton onClick={toggleTheme} label="Toggle theme">
        {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
      </IconButton>

      {/* <IconButton label="Notifications" badge>
        <Bell className="h-5 w-5" />
      </IconButton> */}

      <div className="mx-1 hidden h-6 w-px bg-border sm:block" />

      <div className="flex items-center gap-2 rounded-xl p-1">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-accent text-sm font-semibold text-accent-contrast">
          {initials}
        </span>
        <div className="hidden leading-tight sm:block">
          <p className="text-sm font-medium text-text">{user?.name || "User 1"}</p>
          <p className="text-xs text-text-3">{user?.role || "Administrator"}</p>
        </div>
      </div>

      <IconButton onClick={logout} label="Sign out">
        <LogOut className="h-5 w-5" />
      </IconButton>
    </header>
  )
}

function IconButton({ children, onClick, label, badge }) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="relative grid h-10 w-10 place-items-center rounded-xl border border-border bg-card text-text-2 transition-colors hover:text-text"
    >
      {children}
      {badge && (
        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger ring-2 ring-card" />
      )}
    </button>
  )
}
