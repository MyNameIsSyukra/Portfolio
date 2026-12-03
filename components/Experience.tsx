import { experience } from "@/data/profile";
import Section from "./Section";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Where I've worked" title="Work" accent="Experience" intro="iOS at Apple Developer Academy, backend at a hospital, and the internships before that.">
      <ol className="timeline reveal-group">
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
