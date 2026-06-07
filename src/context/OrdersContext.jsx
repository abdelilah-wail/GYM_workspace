import { createContext, useContext, useCallback, useMemo } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { seedOrders } from "../lib/mockData"

const OrdersContext = createContext(null)

export function OrdersProvider({ children }) {
  const [orders, setOrders] = useLocalStorage("orders", seedOrders())

  const addOrder = useCallback(
    (order) => {
      const id = "o" + Date.now()
      const record = { id, date: new Date().toISOString(), payment: "cash", ...order }
      setOrders((prev) => [record, ...prev])
      return record
    },
    [setOrders],
  )

  const removeOrder = useCallback(
    (id) => {
      setOrders((prev) => prev.filter((o) => o.id !== id))
    },
    [setOrders],
  )

  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
    const totalOrders = orders.length
    const avgOrder = totalOrders ? totalRevenue / totalOrders : 0
    const today = new Date().toDateString()
    const todayRevenue = orders
      .filter((o) => new Date(o.date).toDateString() === today)
      .reduce((sum, o) => sum + (o.total || 0), 0)
    return { totalRevenue, totalOrders, avgOrder, todayRevenue }
  }, [orders])

  const value = { orders, addOrder, removeOrder, stats, setOrders }
  return <OrdersContext.Provider value={value}>{children}</OrdersContext.Provider>
}

export function useOrders() {
  const ctx = useContext(OrdersContext)
  if (!ctx) throw new Error("useOrders must be used within an OrdersProvider")
  return ctx
}
