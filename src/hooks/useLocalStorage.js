import { useCallback, useEffect, useState } from "react"
import { readStore, writeStore } from "../lib/storage"

// State that automatically mirrors itself into localStorage (namespaced).
// Accepts a value or an updater function, just like useState.
export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    const fallback = typeof initialValue === "function" ? initialValue() : initialValue
    return readStore(key, fallback)
  })

  useEffect(() => {
    writeStore(key, value)
  }, [key, value])

  const update = useCallback((next) => {
    setValue((prev) => (typeof next === "function" ? next(prev) : next))
  }, [])

  return [value, update]
}
