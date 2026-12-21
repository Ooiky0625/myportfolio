import { Link } from "react-router-dom"
import SectionHeader from "../components/SectionHeader"
import { projects } from "../data/portfolio"

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <SectionHeader command="projects" />
      <div className="showcase">
        {projects.map((p, i) => (
          <article key={p.id} className={`show ${i === 0 ? "show--lead" : ""}`}>
            <Link to={`/project/${p.id}`} className="show-shot" tabIndex={-1} aria-hidden="true">
              <img src={p.cover} alt="" loading="lazy" />
              <span className="show-open">open ./{p.slug} →</span>
            </Link>
            <div className="show-body">
              <h3 className="show-title">
                <Link to={`/project/${p.id}`}>{p.title}</Link>
              </h3>
              <div className="show-info">
                <p className="project-meta">{p.kind}, {p.year}</p>
                <p className="show-summary">{p.summary}</p>
                <p className="project-stack">{p.stack.join(", ")}</p>
                <div className="project-links">
                  <Link to={`/project/${p.id}`} className="link">Read the case study</Link>
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="link">Source on GitHub</a>}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
