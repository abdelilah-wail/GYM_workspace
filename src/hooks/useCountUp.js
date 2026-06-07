import { useEffect, useRef, useState } from "react"

// Animates a number from 0 to `target` with an ease-out curve.
// Returns the current (rounded) value to render.
export function useCountUp(target, options) {
  const { duration = 1200, decimals = 0 } = options || {}
  const [value, setValue] = useState(0)
  const frame = useRef(0)
  const startTime = useRef(0)

  useEffect(() => {
    const end = Number(target) || 0
    startTime.current = 0
    cancelAnimationFrame(frame.current)

    const tick = (now) => {
      if (!startTime.current) startTime.current = now
      const elapsed = now - startTime.current
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(end * eased)
      if (progress < 1) {
        frame.current = requestAnimationFrame(tick)
      } else {
        setValue(end)
      }
    }

    frame.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame.current)
  }, [target, duration])

  const factor = Math.pow(10, decimals)
  return Math.round(value * factor) / factor
}
