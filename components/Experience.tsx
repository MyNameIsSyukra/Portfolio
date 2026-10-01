import { experience } from "@/data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <ol className="timeline">
        {experience.map((e) => (
          <li key={e.role + e.org} className="timeline-item">
            <div className="timeline-head">
              <div>
                <h3>{e.role}</h3>
                <p className="org">{e.org}</p>
              </div>
              <span className="period">{e.period}</span>
            </div>
            <ul className="points">
              {e.points.map((p) => <li key={p}>{p}</li>)}
            </ul>
            <ul className="tags">
              {e.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
