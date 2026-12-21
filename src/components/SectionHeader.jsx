import { useEffect, useRef, useState } from "react"

// Each section is titled by the terminal command that prints it.
// When the heading first scrolls into view, the command types itself out.
// The section's content is never hidden; only the heading's letters animate.
export default function SectionHeader({ command }) {
  const ref = useRef(null)
  const [shown, setShown] = useState(command.length)
  const [typing, setTyping] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    // headings already on screen when the page opens stay as they are
    if (el.getBoundingClientRect().top < window.innerHeight) return

    setShown(0)
    const timers = []
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setTyping(true)
        for (let i = 1; i <= command.length; i++) {
          timers.push(setTimeout(() => setShown(i), 120 + i * 55))
        }
        timers.push(setTimeout(() => setTyping(false), 120 + command.length * 55 + 900))
      },
      { rootMargin: "0px 0px -15% 0px" },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      timers.forEach(clearTimeout)
      setShown(command.length)
    }
  }, [command])

  return (
    <h2 className="cmd" ref={ref} aria-label={`$ ${command}`}>
      <span className="cmd-prompt" aria-hidden="true">$</span>
      <span aria-hidden="true">{command.slice(0, shown)}</span>
      {typing && <span className="caret cmd-caret" aria-hidden="true" />}
    </h2>
  )
}
