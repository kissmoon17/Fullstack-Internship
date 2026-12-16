import { useState } from "react";
import { skills } from "../data/portfolioData";

const categories = ["All", "Frontend", "Backend", "Tools"];

export default function Skills() {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <span className="section-tag">02 / Skills</span>
        <h2 className="section-title">Tools I’m <span>learning.</span></h2>
        <p className="section-sub">Skills I'm learning and using every day during my internship and BCA studies.</p>

        <div className="filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${active === cat ? "active" : ""}`}
              aria-pressed={active === cat}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="skills-grid">
          {filtered.map((skill) => (
            <div key={skill.name} className="skill-card">
              <div className="skill-head">
                <strong>{skill.name}</strong>
                
              </div>
              <span className="skill-cat">{skill.category}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
