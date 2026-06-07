import { useState } from "react"
import { useOutlet, useLocation } from "react-router-dom"
import { AnimatePresence, motion } from "framer-motion"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
}

const pageTransition = { duration: 0.28, ease: [0.22, 1, 0.36, 1] }

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()
  const outlet = useOutlet()

  const toggleSidebar = () => setCollapsed((v) => !v)

  return (
    <div className="flex h-screen w-full overflow-hidden bg-bg text-text">
      <Sidebar collapsed={collapsed} onToggle={toggleSidebar} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onQuickAction={toggleSidebar} />
        <main className="flex-1 overflow-y-auto px-4 py-6 md:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              variants={pageVariants}
              initial="initial"
              animate="enter"
              exit="exit"
              transition={pageTransition}
              className="mx-auto w-full max-w-[1400px]"
            >
              {outlet}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  )
}
