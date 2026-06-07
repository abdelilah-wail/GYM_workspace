import { NavLink } from "react-router-dom"
import { motion } from "framer-motion"
import {
  LayoutDashboard,
  Users,
  CreditCard,
  ShoppingCart,
  Package,
  Wallet,
  BarChart3,
  Settings,
  Dumbbell,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react"
import { cn } from "../../lib/cn"

const NAV = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/members", label: "Members", icon: Users, badge: 3 },
  { to: "/memberships", label: "Memberships", icon: CreditCard },
  { to: "/pos", label: "Sales", icon: ShoppingCart },
  { to: "/inventory", label: "Inventory", icon: Package, badge: 2 },
  { to: "/payments", label: "Payments", icon: Wallet },
  { to: "/reports", label: "Reports", icon: BarChart3 },
  { to: "/settings", label: "Settings", icon: Settings },
]

const navTransition = { type: "spring", stiffness: 380, damping: 32 }

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={cn(
        "relative z-30 flex h-full flex-col border-r border-border bg-bg-2 transition-[width] duration-300 ease-smooth",
        collapsed ? "w-[76px]" : "w-[308px]"
      )}
    >
      <div className="flex h-16 items-center gap-3 px-4">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-accent text-accent-contrast shadow">
          <Dumbbell className="h-5 w-5" />
        </div>
        {!collapsed && (
          <div className="min-w-0">
            <p className="display truncate text-[10px] font-semibold leading-tight">GYM</p>
            <p className="eyebrow text-text-3">PRO</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {NAV.map((item) => (
          <SidebarLink key={item.to} item={item} collapsed={collapsed} />
        ))}
      </nav>

      <div className="border-t border-border p-3">
        <button
          onClick={onToggle}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-text-2 transition-colors hover:bg-card hover:text-text"
        >
          {collapsed ? <PanelLeft className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
          {!collapsed && <span className="text-sm font-medium">Collapse</span>}
        </button>
      </div>
    </aside>
  )
}

function SidebarLink({ item, collapsed }) {
  const Icon = item.icon
  return (
    <NavLink
      to={item.to}
      end={item.end}
      title={collapsed ? item.label : undefined}
      className={({ isActive }) =>
        cn(
          "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
          isActive ? "text-text" : "text-text-2 hover:bg-card hover:text-text"
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="nav-active"
              className="absolute inset-0 -z-10 rounded-xl bg-card shadow-sm"
              transition={navTransition}
            />
          )}
          <Icon className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="flex-1 truncate">{item.label}</span>}
          {!collapsed && item.badge ? (
            <span className="grid h-5 min-w-[20px] place-items-center rounded-full bg-danger px-1.5 text-[11px] font-semibold text-white">
              {item.badge}
            </span>
          ) : null}
          {collapsed && item.badge ? (
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-danger" />
          ) : null}
        </>
      )}
    </NavLink>
  )
}
