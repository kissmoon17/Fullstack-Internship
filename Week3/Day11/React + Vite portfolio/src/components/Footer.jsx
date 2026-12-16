import { profile } from '../data/portfolioData'
export default function Footer() {
  return <footer className="footer"><div className="container footer-inner">
    <p>© {new Date().getFullYear()} {profile.name} — Built with React + Vite</p>
    <div className="footer-links">
      {profile.github && <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>}
      {profile.linkedin && <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
      <a href="#home">Back to top ↑</a>
    </div>
  </div></footer>
}
