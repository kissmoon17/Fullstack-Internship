import { profile } from '../data/portfolioData'

export default function Contact() {
  const hasContact = profile.email || profile.github || profile.linkedin
  return (
    <section id="contact" className="section">
      <div className="container">
        <span className="section-tag">05 / Contact</span>
        <h2 className="section-title">Let's <span>connect.</span></h2>
        <p className="section-sub">Interested in collaborating or talking about web development? Get in touch.</p>
        <div className="contact-info">
          {profile.email && <a href={`mailto:${profile.email}`} className="contact-item">📧 {profile.email}</a>}
          {profile.github && <a href={profile.github} target="_blank" rel="noreferrer" className="contact-item">🐙 GitHub ↗</a>}
          {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer" className="contact-item">💼 LinkedIn ↗</a>}
          {!hasContact && <p className="section-sub">Contact details coming soon.</p>}
        </div>
      </div>
    </section>
  )
}
