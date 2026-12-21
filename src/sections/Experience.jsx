import { useState } from "react"
import { FiChevronDown } from "react-icons/fi"
import SectionHeader from "../components/SectionHeader"
import SystemFlow from "../components/SystemFlow"
import { experience } from "../data/portfolio"

function Job({ x }) {
  const [open, setOpen] = useState(false)
  const points = x.points ?? []
  const cut = x.highlights ?? points.length
  const more = points.slice(cut)
  const hasMore = more.length > 0 || x.certs?.length > 0
  const panelId = `exp-more-${x.company.replace(/\W+/g, "-").toLowerCase()}`

  return (
    <article className="exp">
      <p className="exp-period">{x.period}</p>
      <div>
        <h3 className="exp-role">
          {x.role}, <span className="exp-company">{x.company}</span>
        </h3>
        {x.stack?.length > 0 && <p className="exp-stack">{x.stack.join(", ")}</p>}
        {x.description && <p className="exp-desc">{x.description}</p>}
        <ul className="bullets">
          {points.slice(0, cut).map((pt) => <li key={pt}>{pt}</li>)}
        </ul>

        {hasMore && (
          <>
            <div id={panelId} className={`exp-more ${open ? "is-open" : ""}`}>
              <div className="exp-more-inner">
                {more.length > 0 && (
                  <ul className="bullets">
                    {more.map((pt) => <li key={pt}>{pt}</li>)}
                  </ul>
                )}
                {x.certs?.length > 0 && (
                  <div className="exp-certs">
                    <p>Internal certifications</p>
                    <ul className="bullets">
                      {x.certs.map((c) => <li key={c}>{c}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
            <button
              className={`exp-toggle ${open ? "is-open" : ""}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
            >
              {open ? "Show less" : `Show ${more.length} more and certifications`}
              <FiChevronDown aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </article>
  )
}

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <SectionHeader command="experience" />
      <SystemFlow />
      {experience.map((x) => (
        <Job key={x.company + x.period} x={x} />
      ))}
    </section>
  )
}
