import { profile } from '../data/portfolioData'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container section-layout">
        <div><span className="section-tag">01 / About</span><h2 className="section-title">A little about <span>me.</span></h2></div>
        <div className="about-copy">
          <p>Hello, I'm {profile.name}. I'm passionate about web development and currently sharpening my skills as a full stack intern while completing my BCA degree.</p>
          <p>Every project teaches me something new. My goal is to become a full-stack developer who builds clean, useful products.</p>
          <a href="#journey" className="text-link">More about my journey <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  )
}
