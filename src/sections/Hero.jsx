import { useLocation, useNavigate } from "react-router-dom"
import Terminal from "../components/Terminal"
import { profile } from "../data/portfolio"
import { goToSection } from "../hooks/scroll"

export default function Hero() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <section id="home" className="hero container">
      <h1 className="hero-name">
        <span>Ooi Kwong</span>{" "}
        <span>Yang</span>
      </h1>
      <div className="hero-row">
        <div className="hero-copy">
          <p className="hero-intro">{profile.intro}</p>
          <p className="hero-status">{profile.status}</p>
          <div className="hero-links">
            <button className="btn btn--primary" onClick={() => goToSection(navigate, pathname, "projects")}>
              See projects
            </button>
            <a className="link" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub</a>
            <a className="link" href={profile.socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="link" href={`mailto:${profile.email}`}>Email</a>
          </div>
        </div>
        <Terminal />
      </div>
    </section>
  )
}
