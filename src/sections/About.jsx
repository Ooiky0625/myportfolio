import SectionHeader from "../components/SectionHeader"
import { about, profile, quickFacts } from "../data/portfolio"

export default function About() {
  return (
    <section id="about" className="section container">
      <SectionHeader command="about" />
      <div className="about">
        <div className="about-photo">
          <img src={profile.photo} alt={`${profile.name} sitting outdoors`} loading="lazy" width="960" height="1280" />
        </div>
        <div>
          <p className="about-lead">{about[0]}</p>
          {about.slice(1).map((p) => (
            <p key={p} className="about-text">{p}</p>
          ))}
          <dl className="kv">
            {quickFacts.map((f) => (
              <div key={f.label} style={{ display: "contents" }}>
                <dt>{f.label}</dt>
                <dd>{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
