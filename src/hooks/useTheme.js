import { useContext } from "react"
import { ThemeContext } from "../context/ThemeContext.jsx"

/**
 * Access the current theme and toggling helpers.
 * Returns { theme, isDark, setTheme, toggleTheme }.
 */
export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) {
    throw new Error("useTheme must be used within a <ThemeProvider>")
  }
  return ctx
}
