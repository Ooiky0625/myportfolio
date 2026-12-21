import { useEffect, useRef, useState } from "react"
import { systemFlow } from "../data/portfolio"

// 3D view of a request moving through the kind of services I worked on.
// three.js loads only when this comes near the screen. The buttons below are the
// keyboard / screen-reader way in, and what shows if WebGL is unavailable.
export default function SystemFlow() {
  const hostRef = useRef(null)
  const sceneRef = useRef(null)
  const [selected, setSelected] = useState(systemFlow.start)
  const [mode, setMode] = useState("idle") // idle | loading | ready | flat

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    let cancelled = false
    const io = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        setMode("loading")
        try {
          const { mountSystemScene, hasWebGL } = await import("../three/systemScene.js")
          if (cancelled) return
          if (!hasWebGL()) return setMode("flat")
          sceneRef.current = mountSystemScene(host, {
            nodes: systemFlow.nodes,
            edges: systemFlow.edges,
            onSelect: setSelected,
            reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
          })
          setMode("ready")
        } catch (err) {
          console.error(err)
          if (!cancelled) setMode("flat")
        }
      },
      { rootMargin: "300px 0px" },
    )
    io.observe(host)
    return () => {
      cancelled = true
      io.disconnect()
      sceneRef.current?.destroy()
      sceneRef.current = null
    }
  }, [])

  useEffect(() => {
    sceneRef.current?.select(selected)
  }, [selected, mode])

  const node = systemFlow.nodes.find((n) => n.id === selected)

  return (
    <div className="flow">
      <div className={`flow-stage ${mode === "flat" ? "is-flat" : ""}`} ref={hostRef}>
        {mode === "loading" && <p className="flow-status mono">loading scene…</p>}
        {mode === "flat" && <p className="flow-status mono">3D isn't available here — pick a step below.</p>}
        {mode === "ready" && <p className="flow-hint mono">drag to rotate · click a box</p>}
      </div>

      <div className="flow-side">
        <p className="flow-kicker mono">$ trace {node.id}</p>
        <h3 className="flow-title">{node.label}</h3>
        <p className="flow-text">{node.text}</p>
        <div className="flow-steps" role="group" aria-label="Steps in the flow">
          {systemFlow.nodes.map((n) => (
            <button
              key={n.id}
              className={`flow-step ${n.id === selected ? "is-on" : ""}`}
              aria-pressed={n.id === selected}
              onClick={() => setSelected(n.id)}
            >
              {n.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
