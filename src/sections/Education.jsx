import SectionHeader from "../components/SectionHeader"
import { education } from "../data/portfolio"

export default function Education() {
  return (
    <section id="education" className="section container">
      <SectionHeader command="education" />
      <div>
        {education.map((e) => (
          <article key={e.school} className="edu">
            <p className="edu-period">{e.period}</p>
            <div>
              <h3 className="edu-school">{e.school}</h3>
              <p className="edu-degree">{e.degree}</p>
            </div>
            <p className="edu-score">{e.highlight}</p>
            <ul className="bullets">
              {e.points.map((pt) => <li key={pt}>{pt}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
}
