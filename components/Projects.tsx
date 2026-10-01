import { projects, profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { ArrowIcon } from "./Icons";
import Section from "./Section";

export default function Projects() {
  const featured = projects.filter((p) => p.highlights.length > 0);
  const others = projects.filter((p) => p.highlights.length === 0);

  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built">
      <div className="projects">
        {featured.map((p) => (
          <article key={p.name} className="project">
            <div className="project-media">
              <img src={asset(p.image)} alt={`${p.name} screenshots`} loading="lazy" />
            </div>
            <div className="project-body">
              <div className="project-meta">
                <span className="kind">{p.kind}</span>
                <span>{p.year} · {p.role}</span>
              </div>
              <h3>
                {p.name}
                {p.badge && <span className="badge">{p.badge}</span>}
              </h3>
              <p>{p.description}</p>
              <ul className="points">
                {p.highlights.map((h) => <li key={h}>{h}</li>)}
              </ul>
              <ul className="tags">
                {p.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <h3 className="sub-title">Earlier projects</h3>
      <div className="mini-grid">
        {others.map((p) => (
          <article key={p.name} className="mini">
            <img src={asset(p.image)} alt={`${p.name} screenshots`} loading="lazy" />
            <div className="mini-body">
              <div className="project-meta">
                <span className="kind">{p.kind}</span>
                <span>{p.year}</span>
              </div>
              <h4>{p.name}</h4>
              <p>{p.description}</p>
              <ul className="tags">
                {p.tags.map((t) => <li key={t}>{t}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <a className="link-more" href={profile.github} target="_blank" rel="noreferrer">
        More on GitHub <ArrowIcon />
      </a>
    </Section>
  );
}
