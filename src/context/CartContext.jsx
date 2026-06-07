import { createContext, useContext, useCallback, useMemo } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useLocalStorage("cart", [])

  const addItem = useCallback(
    (product, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((it) => it.id === product.id)
        if (existing) {
          return prev.map((it) =>
            it.id === product.id ? { ...it, qty: it.qty + qty } : it,
          )
        }
        return [
          ...prev,
          { id: product.id, name: product.name, price: product.price, emoji: product.emoji, qty },
        ]
      })
    },
    [setItems],
  )

  const setQty = useCallback(
    (id, qty) => {
      setItems((prev) =>
        prev
          .map((it) => (it.id === id ? { ...it, qty: Math.max(0, qty) } : it))
          .filter((it) => it.qty > 0),
      )
    },
    [setItems],
  )

  const removeItem = useCallback(
    (id) => {
      setItems((prev) => prev.filter((it) => it.id !== id))
    },
    [setItems],
  )

  const clear = useCallback(() => setItems([]), [setItems])

  const summary = useMemo(() => {
    return items.reduce(
      (acc, it) => {
        acc.count += it.qty
        acc.subtotal += it.qty * it.price
        return acc
      },
      { count: 0, subtotal: 0 },
    )
  }, [items])

  const value = {
    items,
    addItem,
    setQty,
    removeItem,
    clear,
    count: summary.count,
    subtotal: summary.subtotal,
  }
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error("useCart must be used within a CartProvider")
  return ctx
}
