import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"
import { profile, about, experience, skillGroups, projects, education } from "../data/portfolio"

const PROMPT = `${profile.handle}@portfolio:~$`
const SUGGESTIONS = ["help", "whoami", "experience", "projects", "stack", "contact"]

const COMMANDS = ["help", "whoami", "about", "experience", "stack", "play", "skills", "projects", "open", "education", "contact", "ls", "cd", "socials", "date", "echo", "clear", "sudo"]

const BOOT_LINES = [
  ["", `booting ${profile.handle}-portfolio`],
  ["ok", `mounting /experience     ${experience[0].company.toLowerCase()}`],
  ["ok", `loading  /projects       ${projects.length} found`],
  ["ok", `linking  /stack          ${skillGroups[0].items.slice(0, 2).join(", ").toLowerCase()}, …`],
  ["ok", `reading  /education      ${education[0].school.toLowerCase()}`],
  ["", "ready."],
]

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
}

// Returns an array of output lines. Each line is a string or { text, cls } or { link, text }.
function execute(raw, { navigate }) {
  const input = raw.trim()
  const [cmd, ...args] = input.split(/\s+/)
  const arg = args.join(" ")

  switch (cmd?.toLowerCase()) {
    case "":
      return []
    case "help":
      return [
        { text: "available commands", cls: "t-muted" },
        "  whoami        who is this guy?",
        "  about         a short intro",
        "  experience    where I've worked",
        "  stack         languages and tools",
        "  projects      things I've built",
        "  open <n>      open project n",
        "  education     where I studied",
        "  contact       how to reach me",
        "  ls / cd <dir> look around · jump to a section",
        "  clear         clean the screen",
        "  play          a 40-second game",
        { text: "tip: ↑/↓ for history, tab to autocomplete", cls: "t-muted" },
      ]
    case "whoami":
      return [
        { text: profile.name, cls: "t-accent" },
        `${profile.role}, CS (Multimedia) at ${profile.university}`,
        `previously ${experience[0].role}, ${experience[0].company}`,
        { text: `${profile.location}. ${profile.status}.`, cls: "t-muted" },
      ]
    case "about":
      return [about[0]]
    case "experience":
    case "work-history":
      return experience.map((x) => ({ text: `${x.period.padEnd(20, " ")} ${x.role} @ ${x.company}` }))
    case "skills":
    case "stack":
      return skillGroups.map((g) => ({ text: `${g.title.padEnd(16, " ")} ${g.items.join(", ")}` }))
    case "projects":
    case "work":
      return [
        ...projects.map((p) => `  [${p.id}] ${p.title.padEnd(16, " ")} ${p.kind}`),
        { text: "run `open 1` to view one", cls: "t-muted" },
      ]
    case "open": {
      const p = projects.find((x) => x.id === arg || x.slug === arg.toLowerCase() || x.title.toLowerCase() === arg.toLowerCase())
      if (!p) return [{ text: `open: no project "${arg}". try \`projects\``, cls: "t-error" }]
      setTimeout(() => navigate(`/project/${p.id}`), 400)
      return [{ text: `opening ${p.title}…`, cls: "t-accent" }]
    }
    case "education":
      return education.map((e) => `${e.period.padEnd(16, " ")} ${e.school} — ${e.highlight}`)
    case "contact":
    case "socials":
      return [
        { link: `mailto:${profile.email}`, text: `email     ${profile.email}` },
        { link: profile.socials.github, text: "github    github.com/Ooiky0625" },
        { link: profile.socials.linkedin, text: "linkedin  linkedin.com/in/ooiky0625" },
      ]
    case "ls":
      return [{ text: "about   experience   stack   projects   education   contact", cls: "t-accent" }]
    case "cd": {
      const map = { about: "about", "about.md": "about", stack: "stack", skills: "stack", "stack.json": "stack", work: "projects", projects: "projects", experience: "experience", "experience.log": "experience", education: "education", "education.log": "education", contact: "contact", "contact.sh": "contact", "~": "home", "/": "home", "..": "home" }
      const target = map[arg.toLowerCase()]
      if (!target) return [{ text: `cd: no such directory: ${arg || "(empty)"}`, cls: "t-error" }]
      setTimeout(() => scrollTo(target), 150)
      return [{ text: `→ ${target}`, cls: "t-muted" }]
    }
    case "date":
      return [new Date().toString()]
    case "echo":
      return [arg]
    case "sudo":
      if (/hire/.test(arg)) {
        setTimeout(() => scrollTo("contact"), 900)
        return [
          { text: "[sudo] password for recruiter: ••••••••", cls: "t-muted" },
          { text: "✔ access granted. great choice.", cls: "t-accent" },
          "taking you to the contact form…",
        ]
      }
      return [{ text: "nice try. this incident will be reported.", cls: "t-error" }]
    case "play":
    case "game":
      setTimeout(() => window.dispatchEvent(new Event("open-game")), 300)
      return [{ text: "launching rhythm-of-ages --mini … (esc to quit)", cls: "t-accent" }]
    case "rm":
      return [{ text: "rm: permission denied — this portfolio is load-bearing.", cls: "t-error" }]
    case "exit":
      return [{ text: "there is no escape. try `help`.", cls: "t-muted" }]
    default:
      return [{ text: `command not found: ${cmd}. type \`help\``, cls: "t-error" }]
  }
}

export default function Terminal() {
  const navigate = useNavigate()
  const [history, setHistory] = useState([]) // { input, output[] }
  const [value, setValue] = useState("")
  const [booting, setBooting] = useState(true)
  const [bootText, setBootText] = useState("")
  const [bootLog, setBootLog] = useState([])
  const [past, setPast] = useState([])
  const [cursor, setCursor] = useState(-1)
  const inputRef = useRef(null)
  const bodyRef = useRef(null)

  // Boot: stream a short start-up log (first visit per tab only), then type `whoami`.
  // Any key or click skips straight to the end. Reduced motion skips it entirely.
  useEffect(() => {
    const text = "whoami"
    const timers = []
    const later = (fn, ms) => timers.push(setTimeout(fn, ms))
    let done = false

    const finish = (withLog) => {
      if (done) return
      done = true
      timers.forEach(clearTimeout)
      if (withLog) setBootLog(BOOT_LINES)
      setBootText("")
      setHistory([{ input: text, output: execute(text, { navigate }) }])
      setBooting(false)
      try { sessionStorage.setItem("booted", "1") } catch { /* private mode */ }
      window.removeEventListener("keydown", skip)
      window.removeEventListener("pointerdown", skip)
    }
    const skip = () => finish(true)

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    let seen = false
    try { seen = sessionStorage.getItem("booted") === "1" } catch { /* private mode */ }
    if (reduce || seen) {
      finish(false)
      return () => timers.forEach(clearTimeout)
    }

    window.addEventListener("keydown", skip)
    window.addEventListener("pointerdown", skip)

    let t = 250
    BOOT_LINES.forEach((_, n) => {
      t += n === 0 ? 0 : 140
      later(() => setBootLog(BOOT_LINES.slice(0, n + 1)), t)
    })
    t += 450
    for (let i = 1; i <= text.length; i++) {
      later(() => setBootText(text.slice(0, i)), t)
      t += 75
    }
    later(() => finish(false), t + 300)

    return () => {
      timers.forEach(clearTimeout)
      window.removeEventListener("keydown", skip)
      window.removeEventListener("pointerdown", skip)
    }
  }, [navigate])

  useEffect(() => {
    const el = bodyRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [history, bootText, bootLog])

  const submit = (cmdText) => {
    const text = cmdText ?? value
    if (text.trim().toLowerCase() === "clear") {
      setHistory([])
      setBootLog([])
    } else {
      const output = execute(text, { navigate })
      setHistory((h) => [...h, { input: text, output }])
    }
    if (text.trim()) setPast((p) => [...p, text])
    setCursor(-1)
    setValue("")
  }

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault()
      submit()
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      if (!past.length) return
      const next = cursor === -1 ? past.length - 1 : Math.max(0, cursor - 1)
      setCursor(next)
      setValue(past[next])
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (cursor === -1) return
      const next = cursor + 1
      if (next >= past.length) {
        setCursor(-1)
        setValue("")
      } else {
        setCursor(next)
        setValue(past[next])
      }
    } else if (e.key === "Tab") {
      e.preventDefault()
      const match = COMMANDS.find((c) => c.startsWith(value.toLowerCase()) && value)
      if (match) setValue(match + " ")
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault()
      setHistory([])
    }
  }

  const runChip = (c) => {
    if (booting) return
    submit(c)
  }

  // the click only moves focus to the real <input>, which is reachable by keyboard on its own
  return (
    // unslop-anything-ignore clickable-div
    <div className="term glass" onClick={() => !booting && inputRef.current?.focus({ preventScroll: true })}>
      <div className="term-bar">
        <span>{profile.handle}@portfolio: ~</span>
        <span>type help</span>
      </div>

      <div className="term-body" ref={bodyRef}>
        {bootLog.length > 0 && (
          <div className="term-block">
            {bootLog.map(([status, text]) => (
              <p key={text}>
                <span className={status === "ok" ? "t-ok" : "t-muted"}>{status === "ok" ? "[  ok  ]" : "        "}</span> {text}
              </p>
            ))}
          </div>
        )}
        {history.map((h, i) => (
          <div key={i} className="term-block">
            <p>
              <span className="t-prompt">{PROMPT}</span> {h.input}
            </p>
            {h.output.map((line, j) => {
              if (typeof line === "string") return <p key={j}>{line || "\u00a0"}</p>
              if (line.link)
                return (
                  <p key={j}>
                    <a href={line.link} target={line.link.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="t-link">
                      {line.text}
                    </a>
                  </p>
                )
              return (
                <p key={j} className={line.cls}>
                  {line.text}
                </p>
              )
            })}
          </div>
        ))}

        <div className="term-input-row">
          <label htmlFor="term-input" className="t-prompt">{PROMPT}</label>
          {booting ? (
            <span className="term-typed">
              {bootText}
              <span className="caret" />
            </span>
          ) : (
            <input
              id="term-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              spellCheck="false"
              autoComplete="off"
              autoCapitalize="off"
              placeholder={history.length <= 1 ? "type 'help' and press enter" : ""}
              aria-label="Terminal input"
            />
          )}
        </div>
      </div>

      <div className="term-chips">
        {SUGGESTIONS.map((c) => (
          <button key={c} className="chip" onClick={(e) => { e.stopPropagation(); runChip(c) }} disabled={booting}>
            {c}
          </button>
        ))}
      </div>
    </div>
  )
}
