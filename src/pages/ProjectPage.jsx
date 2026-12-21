import { Link, useParams } from "react-router-dom"
import { FiArrowLeft, FiArrowRight } from "react-icons/fi"
import SectionHeader from "../components/SectionHeader"
import { projects } from "../data/portfolio"
import { usePageMeta } from "../hooks/usePageMeta"

export default function ProjectPage() {
  const { projectId } = useParams()
  const idx = projects.findIndex((p) => p.id === projectId || p.slug === projectId)
  const p = projects[idx]
  usePageMeta(
    p
      ? { title: `${p.title} (${p.kind}, ${p.year})`, description: p.summary, path: `/project/${p.id}` }
      : { title: "Project not found", path: `/project/${projectId}` },
  )

  if (!p) {
    return (
      <main className="container page-pad center">
        <h1 className="pp-title">No project at this address</h1>
        <p>It may have been renamed. The full list is on the home page.</p>
        <Link to="/#projects" className="btn">Back to projects</Link>
      </main>
    )
  }

  const next = projects[(idx + 1) % projects.length]
  const hasMedia = p.media?.videos?.length || p.media?.images?.length

  return (
    <main className="container page-pad">
      <Link to="/#projects" className="back-link"><FiArrowLeft aria-hidden="true" /> cd ../projects</Link>

      <header className="pp-head">
        <p className="project-meta">{p.kind}, {p.year}</p>
        <h1 className="pp-title">{p.title}</h1>
        <p className="pp-summary">{p.summary}</p>
        <p className="pp-stack">{p.stack.join(", ")}</p>
        <div className="pp-actions">
          {hasMedia && (
            <a
              href="#demo"
              className="btn btn--primary"
              onClick={(e) => { e.preventDefault(); document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" }) }}
            >
              Watch the demo
            </a>
          )}
          {p.github ? (
            <a href={p.github} target="_blank" rel="noreferrer" className="btn">Source on GitHub</a>
          ) : (
            <span className="pp-stack">Source is in a private team repository.</span>
          )}
        </div>
      </header>

      <div className="pp-hero">
        <img src={p.hero} alt={`${p.title} preview`} />
      </div>

      <section className="pp-section">
        <SectionHeader command="cat overview.md" />
        {p.overview.map((para) => <p key={para} className="pp-text">{para}</p>)}
      </section>

      <section className="pp-section">
        <SectionHeader command="ls features/" />
        <ol className="pp-list">
          {p.features.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pp-section">
        <SectionHeader command="cat challenges.log" />
        <ol className="pp-list">
          {p.challenges.map(([title, body]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="pp-section">
        <SectionHeader command="cat outcome.md" />
        <p className="pp-outcome">{p.outcome}</p>
      </section>

      {hasMedia ? (
        <section id="demo" className="pp-section">
          <SectionHeader command="open demo/" />
          <div className="media-grid">
            {p.media.videos?.map((v) => (
              <figure key={v.src}>
                <div className="media-frame">
                  <video src={v.src} controls preload="metadata" playsInline muted />
                </div>
                <figcaption className="media-cap">{v.caption}</figcaption>
              </figure>
            ))}
            {p.media.images?.map((m) => (
              <figure key={m.src}>
                <a href={m.src} target="_blank" rel="noreferrer" className="media-frame" style={{ display: "block" }}>
                  <img src={m.src} alt={m.caption} loading="lazy" />
                </a>
                <figcaption className="media-cap">{m.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <Link to={`/project/${next.id}`} className="next-project">
        <span>Next project</span>
        <span className="next-title">{next.title} <FiArrowRight aria-hidden="true" /></span>
      </Link>
    </main>
  )
}
