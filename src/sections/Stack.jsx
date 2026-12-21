import SectionHeader from "../components/SectionHeader"
import { skillGroups } from "../data/portfolio"

export default function Stack() {
  return (
    <section id="stack" className="section container">
      <SectionHeader command="stack" />
      <dl className="kv stack">
        {skillGroups.map((g) => (
          <div key={g.title} style={{ display: "contents" }}>
            <dt>{g.title.toLowerCase()}</dt>
            <dd>{g.items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
