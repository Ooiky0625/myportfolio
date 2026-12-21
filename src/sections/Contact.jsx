import { useState } from "react"
import emailjs from "emailjs-com"
import { FiCheck, FiCopy } from "react-icons/fi"
import SectionHeader from "../components/SectionHeader"
import { profile } from "../data/portfolio"

const EMAILJS = { service: "service_kgj2uxs", template: "template_2u4wi4j", publicKey: "L1jXFy_ro8fKiwFlM" }
const EMPTY = { name: "", email: "", subject: "", message: "" }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState("idle") // idle | sending | sent | error
  const [copied, setCopied] = useState(false)

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setStatus("sending")
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, form, EMAILJS.publicKey)
      setStatus("sent")
      setForm(EMPTY)
    } catch (err) {
      console.error("EmailJS error:", err)
      setStatus("error")
    }
  }

  const copy = () => {
    navigator.clipboard?.writeText(profile.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section id="contact" className="section container">
      <SectionHeader command="contact" />
      <p className="contact-lead">{profile.status}. Email is the quickest way to reach me.</p>

      <button className="big-email" onClick={copy} aria-label={`Copy email address ${profile.email}`}>
        <span className="big-email-text">{profile.email}</span>
        <span className="big-email-hint" aria-live="polite">
          {copied ? <><FiCheck aria-hidden="true" /> copied to clipboard</> : <><FiCopy aria-hidden="true" /> click to copy</>}
        </span>
      </button>

      <div className="contact-links">
        <a href={`mailto:${profile.email}`} className="link">Open in mail app</a>
        <a href={profile.socials.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
        <a href={profile.socials.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
        <a href={profile.socials.instagram} target="_blank" rel="noreferrer" className="link">Instagram</a>
      </div>

      <details className="contact-more" open={status !== "idle" || undefined}>
        <summary>Or leave a message here</summary>
        <form className="contact-form" onSubmit={onSubmit}>
          <div className="field-row">
            <label className="field">
              <span>Name</span>
              <input name="name" value={form.name} onChange={onChange} required autoComplete="name" />
            </label>
            <label className="field">
              <span>Email</span>
              <input name="email" type="email" value={form.email} onChange={onChange} required autoComplete="email" />
            </label>
          </div>
          <label className="field">
            <span>Subject</span>
            <input name="subject" value={form.subject} onChange={onChange} required />
          </label>
          <label className="field">
            <span>Message</span>
            <textarea name="message" rows="5" value={form.message} onChange={onChange} required />
          </label>
          <button className="btn btn--primary" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className={`form-note ${status === "error" ? "err" : "ok"}`} role="status">
            {status === "sent" && "Sent. I'll reply to the address you gave."}
            {status === "error" && `Couldn't send the message. Your text is still here — try again, or email ${profile.email}.`}
          </p>
        </form>
      </details>
    </section>
  )
}
