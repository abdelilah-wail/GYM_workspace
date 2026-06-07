// Tiny localStorage wrapper. Everything is namespaced under "gf:" so the app
// never collides with other keys on the same origin.
const PREFIX = "gf:"

export function readStore(key, fallback) {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

export function writeStore(key, value) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    /* storage unavailable - ignore */
  }
}

export function removeStore(key) {
  try {
    localStorage.removeItem(PREFIX + key)
  } catch {
    /* storage unavailable - ignore */
  }
}
