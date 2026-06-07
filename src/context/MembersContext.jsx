import { createContext, useContext, useCallback } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { seedMembers } from "../lib/mockData"

const MembersContext = createContext(null)

export function MembersProvider({ children }) {
  const [members, setMembers] = useLocalStorage("members", seedMembers)

  // If storage returned null / corrupted data, fall back to seed.
  const safeMembers = Array.isArray(members) && members.length > 0 ? members : seedMembers()

  const addMember = useCallback(
    (member) => {
      const id = "m" + Date.now()
      setMembers((prev) => [{ ...member, id }, ...prev])
      return id
    },
    [setMembers],
  )

  const updateMember = useCallback(
    (id, patch) => {
      setMembers((prev) => prev.map((m) => (m.id === id ? { ...m, ...patch } : m)))
    },
    [setMembers],
  )

  const removeMember = useCallback(
    (id) => {
      setMembers((prev) => prev.filter((m) => m.id !== id))
    },
    [setMembers],
  )

  const value = { members: safeMembers, addMember, updateMember, removeMember, setMembers }
  return <MembersContext.Provider value={value}>{children}</MembersContext.Provider>
}

export function useMembers() {
  const ctx = useContext(MembersContext)
  if (!ctx) throw new Error("useMembers must be used within a MembersProvider")
  return ctx
}
