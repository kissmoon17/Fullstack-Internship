import { profile } from '../data/portfolioData'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow"><span className="status-dot" /> Currently learning & building</p>
          <h1>Hi, I'm <span>{profile.name}.</span></h1>
          <p className="hero-role">BCA student <span>/</span> Full stack intern</p>
          <p className="hero-desc">{profile.summary}</p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">View my work <span aria-hidden="true">↗</span></a>
            <a href="#contact" className="text-link">Get in touch <span aria-hidden="true">→</span></a>
          </div>
        </div>
        <aside className="hero-aside" aria-label="A little about me">
          <p className="aside-label">A little about me</p>
          <div className="aside-row"><span>Studying</span><strong>BCA</strong></div>
          <div className="aside-row"><span>Currently</span><strong>Full stack intern</strong></div>
          <div className="aside-row"><span>Working with</span><strong>React & Vite</strong></div>
        </aside>
      </div>
      <div className="container hero-bottom"><span>Based on curiosity. Built with care.</span><a href="#about">Scroll to explore ↓</a></div>
    </section>
  )
}
