import { useEffect } from "react"
import { BrowserRouter, Routes, Route, Navigate, useLocation, useParams } from "react-router-dom"
import Background from "./components/Background"
import Nav from "./components/Nav"
import Footer from "./components/Footer"
import CommandPalette from "./components/CommandPalette"
import GameHost from "./components/GameHost"
import Home from "./pages/Home"
import ProjectPage from "./pages/ProjectPage"

let firstLoad = true

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      // give the new route time to render and lay out before scrolling to the anchor
      const id = hash.slice(1)
      const instant = firstLoad
      const t = setTimeout(() => {
        firstLoad = false
        document.getElementById(id)?.scrollIntoView({ behavior: instant ? "instant" : "smooth" })
      }, instant ? 300 : 80)
      return () => clearTimeout(t)
    }
    firstLoad = false
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function LegacyLiveRedirect() {
  const { projectId } = useParams()
  return <Navigate to={`/project/${projectId}#demo`} replace />
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <Background />
      <Nav />
      <CommandPalette />
      <GameHost />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/project/:projectId" element={<ProjectPage />} />
        <Route path="/live-project/:projectId" element={<LegacyLiveRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
