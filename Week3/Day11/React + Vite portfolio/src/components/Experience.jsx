import { timeline } from "../data/portfolioData";

export default function Experience() {
  return (
    <section id="journey" className="section section-alt">
      <div className="container">
        <span className="section-tag">04 / Journey</span>
        <h2 className="section-title">Education & <span>internship.</span></h2>
        <p className="section-sub">Where I've been, what I'm doing now, and where I'm headed.</p>

        <div className="timeline">
          {timeline.map((item, i) => (
            <div key={i} className="timeline-item">
              <div className="timeline-icon" aria-hidden="true" />
              <div className="timeline-card">
                <span className="timeline-period">{item.period}</span>
                <h3>{item.title}</h3>
                <h4>{item.org}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
