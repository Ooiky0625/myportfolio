import { useEffect, useMemo, useRef, useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { FiArrowRight, FiCopy, FiGithub, FiLinkedin, FiHash, FiFolder, FiMail, FiSearch, FiPlay } from "react-icons/fi"
import { profile, projects } from "../data/portfolio"
import { goToSection } from "../hooks/scroll"
import { SECTIONS } from "./Nav"

export default function CommandPalette() {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState("")
  const [index, setIndex] = useState(0)
  const [toast, setToast] = useState("")
  const inputRef = useRef(null)
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const commands = useMemo(
    () => [
      ...SECTIONS.map((s) => ({
        group: "Navigate",
        label: `Go to ${s.label}`,
        icon: <FiHash />,
        run: () => goToSection(navigate, pathname, s.id),
      })),
      ...projects.map((p) => ({
        group: "Projects",
        label: p.title,
        hint: p.kind,
        icon: <FiFolder />,
        run: () => navigate(`/project/${p.id}`),
      })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: profile.email,
        icon: <FiCopy />,
        run: () => {
          navigator.clipboard?.writeText(profile.email)
          setToast("Email copied to clipboard")
        },
      },
      { group: "Actions", label: "Play the mini game", hint: "rhythm-of-ages", icon: <FiPlay />, run: () => window.dispatchEvent(new Event("open-game")) },
      { group: "Actions", label: "Send an email", icon: <FiMail />, run: () => (window.location.href = `mailto:${profile.email}`) },
      { group: "Links", label: "Open GitHub", icon: <FiGithub />, run: () => window.open(profile.socials.github, "_blank") },
      { group: "Links", label: "Open LinkedIn", icon: <FiLinkedin />, run: () => window.open(profile.socials.linkedin, "_blank") },
    ],
    [navigate, pathname],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter((c) => `${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q))
  }, [commands, query])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }
    const onOpen = () => setOpen(true)
    window.addEventListener("keydown", onKey)
    window.addEventListener("open-palette", onOpen)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("open-palette", onOpen)
    }
  }, [])

  useEffect(() => {
    if (open) {
      setQuery("")
      setIndex(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  useEffect(() => setIndex(0), [query])

  useEffect(() => {
    if (!toast) return
    const t = setTimeout(() => setToast(""), 2000)
    return () => clearTimeout(t)
  }, [toast])

  const run = (cmd) => {
    if (!cmd) return
    setOpen(false)
    cmd.run()
  }

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === "Enter") {
      e.preventDefault()
      run(filtered[index])
    }
  }

  let lastGroup = null

  return (
    <>
      {open && (
        <div className="palette-backdrop" onMouseDown={() => setOpen(false)}>
          <div className="palette glass" role="dialog" aria-label="Command palette" onMouseDown={(e) => e.stopPropagation()}>
            <div className="palette-search">
              <FiSearch />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                aria-label="Search commands"
              />
              <kbd>esc</kbd>
            </div>
            <ul className="palette-list">
              {filtered.length === 0 && <li className="palette-empty mono">No results for “{query}”</li>}
              {filtered.map((c, i) => {
                const header = c.group !== lastGroup ? c.group : null
                lastGroup = c.group
                return (
                  <li key={c.group + c.label}>
                    {header && <p className="palette-group mono">{header}</p>}
                    <button
                      className={`palette-item ${i === index ? "is-active" : ""}`}
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => run(c)}
                    >
                      <span className="palette-icon">{c.icon}</span>
                      <span>{c.label}</span>
                      {c.hint && <span className="palette-hint mono">{c.hint}</span>}
                      <FiArrowRight className="palette-go" />
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      )}
      <div className={`toast glass mono ${toast ? "is-in" : ""}`} role="status">{toast}</div>
    </>
  )
}
