import { useEffect } from "react"

const SITE = "https://ooiky.vercel.app"
const DEFAULT_TITLE = "Ooi Kwong Yang — Java Backend & Software Engineer"
const DEFAULT_DESC =
  "Ooi Kwong Yang (ooiky) is a Java backend developer and Computer Science (Multimedia) student at Universiti Malaya, previously a backend engineering intern at Ant International. Projects in web, Android, AI and VR."

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

// Sets the tab title, description and canonical URL for the current page.
export function usePageMeta({ title, description, path = "/" } = {}) {
  useEffect(() => {
    const t = title ? `${title} — Ooi Kwong Yang` : DEFAULT_TITLE
    const d = description || DEFAULT_DESC
    const url = `${SITE}${path}`
    document.title = t
    setMeta('meta[name="description"]', "content", d)
    setMeta('link[rel="canonical"]', "href", url)
    setMeta('meta[property="og:title"]', "content", t)
    setMeta('meta[property="og:url"]', "content", url)
  }, [title, description, path])
}
