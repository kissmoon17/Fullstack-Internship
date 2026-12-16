import { useState } from 'react'
import { projects } from '../data/portfolioData'

const filters = ['All', 'Frontend', 'Full Stack']
export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active)
  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-heading"><div><span className="section-tag">03 / Projects</span><h2 className="section-title">Selected <span>work.</span></h2></div><p className="section-sub">A place to share the projects I build on my learning journey.</p></div>
        <div className="filter-bar" aria-label="Filter projects">
          {filters.map((f) => <button key={f} className={`filter-btn ${active === f ? 'active' : ''}`} onClick={() => setActive(f)} aria-pressed={active === f}>{f}</button>)}
        </div>
        {filtered.length === 0 ? (
          <div className="empty-state" aria-live="polite"><span className="empty-index">↗</span><div><h3>{projects.length ? `No ${active.toLowerCase()} projects yet.` : 'Work in progress.'}</h3><p>{projects.length ? 'Try another filter to see more work.' : 'I’m currently learning and building. Projects will find their home here soon.'}</p></div></div>
        ) : <div className="projects-grid">{filtered.map((project) => (
          <article key={project.id} className="project-card">
            <div className="project-body"><span className="project-cat">{project.category}</span><h3>{project.title}</h3><p>{project.description}</p><div className="tech-tags">{project.tech.map((t) => <span key={t}>{t}</span>)}</div><div className="project-links">{project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub ↗</a>}</div></div>
          </article>
        ))}</div>}
      </div>
    </section>
  )
}
