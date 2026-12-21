import { usePageMeta } from "../hooks/usePageMeta"
import Hero from "../sections/Hero"
import About from "../sections/About"
import Experience from "../sections/Experience"
import Stack from "../sections/Stack"
import Projects from "../sections/Projects"
import Education from "../sections/Education"
import Contact from "../sections/Contact"

export default function Home() {
  usePageMeta()
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Stack />
      <Projects />
      <Education />
      <Contact />
    </main>
  )
}
