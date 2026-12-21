import { useEffect, useRef, useState } from "react"

// Opened by `play` in the terminal or from ⌘K. three.js and the game load only then.
export default function GameHost() {
  const dialogRef = useRef(null)
  const stageRef = useRef(null)
  const gameRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [round, setRound] = useState(0)
  const [stats, setStats] = useState({ score: 0, combo: 0, misses: 0, left: 40 })
  const [result, setResult] = useState(null)
  const [error, setError] = useState("")

  useEffect(() => {
    const onOpen = () => setOpen(true)
    window.addEventListener("open-game", onOpen)
    return () => window.removeEventListener("open-game", onOpen)
  }, [])

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  useEffect(() => {
    if (!open) return
    let cancelled = false
    setResult(null)
    setError("")
    import("../three/rhythmGame.js")
      .then(({ mountRhythmGame }) => {
        if (cancelled || !stageRef.current) return
        gameRef.current = mountRhythmGame(stageRef.current, { onStats: setStats, onEnd: setResult })
      })
      .catch((err) => {
        console.error(err)
        setError("Couldn't start the game on this device.")
      })
    return () => {
      cancelled = true
      gameRef.current?.destroy()
      gameRef.current = null
    }
  }, [open, round])

  return (
    <dialog ref={dialogRef} className="game glass" onClose={() => setOpen(false)} aria-label="Rhythm of Ages, mini version">
      <div className="game-bar mono">
        <span>rhythm-of-ages --mini</span>
        <span className="game-stats" aria-live="off">
          score {stats.score} · combo {stats.combo} · missed {stats.misses} · {stats.left}s
        </span>
        <button className="game-close" onClick={() => setOpen(false)}>esc ✕</button>
      </div>
      <div className="game-stage" ref={stageRef}>
        {error && <p className="game-msg">{error}</p>}
        {result && (
          <div className="game-msg">
            <p className="game-final">{result.score}</p>
            <p className="mono muted">best combo {result.best} · missed {result.misses}</p>
            <div className="game-actions">
              <button className="btn btn--primary" onClick={() => setRound((r) => r + 1)}>Play again</button>
              <button className="btn" onClick={() => setOpen(false)}>Back to the site</button>
            </div>
          </div>
        )}
      </div>
      <p className="game-help mono">Swipe through each block in the direction of its arrow. Built as a nod to my VR game, Rhythm of Ages.</p>
    </dialog>
  )
}
