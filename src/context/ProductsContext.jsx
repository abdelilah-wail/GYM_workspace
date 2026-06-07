import { createContext, useContext, useCallback } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { seedProducts } from "../lib/mockData"

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useLocalStorage("products", seedProducts())

  const addProduct = useCallback(
    (product) => {
      const id = "p" + Date.now()
      setProducts((prev) => [{ ...product, id }, ...prev])
      return id
    },
    [setProducts],
  )

  const updateProduct = useCallback(
    (id, patch) => {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)))
    },
    [setProducts],
  )

  const removeProduct = useCallback(
    (id) => {
      setProducts((prev) => prev.filter((p) => p.id !== id))
    },
    [setProducts],
  )

  // Decrease stock for each sold line item (used by the POS checkout).
  const reduceStock = useCallback(
    (items) => {
      setProducts((prev) =>
        prev.map((p) => {
          const line = items.find((it) => it.id === p.id)
          return line ? { ...p, stock: Math.max(0, p.stock - line.qty) } : p
        }),
      )
    },
    [setProducts],
  )

  const value = { products, addProduct, updateProduct, removeProduct, reduceStock, setProducts }
  return <ProductsContext.Provider value={value}>{children}</ProductsContext.Provider>
}

export function useProducts() {
  const ctx = useContext(ProductsContext)
  if (!ctx) throw new Error("useProducts must be used within a ProductsProvider")
  return ctx
}
