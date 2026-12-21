import { useEffect, useState } from "react"

export function useActiveSection(ids, enabled = true) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    if (!enabled) return
    const onScroll = () => {
      const mid = window.innerHeight * 0.35
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= mid) current = id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [ids, enabled])
  return active
}
