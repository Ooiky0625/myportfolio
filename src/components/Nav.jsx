import { useEffect, useState } from "react"
import { Link, useLocation, useNavigate } from "react-router-dom"
import { useActiveSection } from "../hooks/useActiveSection"
import { goToSection, openPalette } from "../hooks/scroll"
import { profile } from "../data/portfolio"

export const SECTIONS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "stack", label: "Stack" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
]
const IDS = ["home", ...SECTIONS.map((s) => s.id)]

export default function Nav() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isHome = pathname === "/"
  const active = useActiveSection(IDS, isHome)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const isMac = typeof navigator !== "undefined" && /Mac|iPhone|iPad/.test(navigator.platform)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const go = (id) => {
    setOpen(false)
    goToSection(navigate, pathname, id)
  }

  return (
    <header className={`nav-wrap ${scrolled ? "is-scrolled" : ""}`}>
      <nav className={`nav glass ${open ? "is-open" : ""}`} aria-label="Main">
        <Link to="/" className="nav-brand" onClick={() => { setOpen(false); if (isHome) window.scrollTo({ top: 0, behavior: "smooth" }) }}>
          <span className="nav-mark" aria-hidden="true">&gt;_</span>
          <span>{profile.handle}</span>
        </Link>

        <ul className="nav-links">
          {SECTIONS.map((s) => (
            <li key={s.id}>
              <button
                className={`nav-link ${isHome && active === s.id ? "is-active" : ""}`}
                onClick={() => go(s.id)}
              >
                {s.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          <button className="kbd-btn" onClick={openPalette} aria-label="Open command palette">
            <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
            <kbd>K</kbd>
          </button>
          <button
            className={`nav-burger ${open ? "is-open" : ""}`}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  )
}
