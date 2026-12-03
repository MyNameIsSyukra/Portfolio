import { certifications, education, languages, organizations, profile, skills } from "@/data/profile";
import { ArrowIcon } from "./Icons";
import Section from "./Section";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="What I work with" title="Tech" accent="Stack" intro="Swift and SwiftUI on the device, Go and Node.js on the server.">
      <div className="skills reveal-group">
        {skills.map((s) => (
          <div key={s.group} className="card">
            <h3>{s.group}</h3>
            <ul className="tags">
              {s.items.map((i) => <li key={i}>{i}</li>)}
            </ul>
          </div>
        ))}
      </div>

      <div className="bg-grid reveal-group">
        <div className="card">
          <h3>Education</h3>
          <p className="strong">{education.school}</p>
          <p>{education.degree}</p>
          <p className="muted">{education.period} · GPA {education.gpa}</p>
        </div>
        <div className="card">
          <h3>Certifications</h3>
          <ul className="plain">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <a className="link-more" href={profile.certificates} target="_blank" rel="noreferrer">
            All certificates <ArrowIcon />
          </a>
        </div>
        <div className="card">
          <h3>Languages</h3>
          <ul className="plain">
            {languages.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </div>
      </div>

      <h3 className="sub-title reveal">Leadership & organizations</h3>
      <div className="orgs reveal-group">
        {organizations.map((o) => (
          <div key={o.role + o.org} className="card">
            <p className="period">{o.period}</p>
            <h4>{o.role}</h4>
            <p className="org">{o.org}</p>
            <p className="muted">{o.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
