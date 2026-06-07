import { createContext, useState, useCallback } from "react"

// The ONLY valid credentials for the app.
const AUTH_USER = "user1"
const AUTH_PASS = "user123321"
const STORAGE_KEY = "gf-auth"

export const AuthContext = createContext(null)

function readStored() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY) || sessionStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

// Persist to localStorage when "remember me" is on, otherwise to sessionStorage
// (clears when the tab closes). Always clear both first.
function persist(user, remember) {
  try {
    localStorage.removeItem(STORAGE_KEY)
    sessionStorage.removeItem(STORAGE_KEY)
    if (!user) return
    const store = remember ? localStorage : sessionStorage
    store.setItem(STORAGE_KEY, JSON.stringify(user))
  } catch {
    /* storage unavailable - keep in-memory only */
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStored)
  const [error, setError] = useState("")

  const login = useCallback(({ username, password, remember }) => {
    const ok = String(username).trim() === AUTH_USER && password === AUTH_PASS
    if (!ok) {
      setError("Incorrect username or password. Please try again.")
      return false
    }
    const profile = { username: AUTH_USER, name: "User 1", role: "Administrator", since: Date.now() }
    persist(profile, remember)
    setError("")
    setUser(profile)
    return true
  }, [])

  const logout = useCallback(() => {
    persist(null, false)
    setUser(null)
  }, [])

  const value = {
    user,
    isAuthenticated: Boolean(user),
    error,
    setError,
    login,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
