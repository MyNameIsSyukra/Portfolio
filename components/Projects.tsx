import Link from "next/link";
import { projects, profile, type Project } from "@/data/profile";
import { asset } from "@/lib/asset";
import { ArrowIcon } from "./Icons";
import Section from "./Section";

function Media({ p }: { p: Project }) {
  return p.image
    ? <img src={asset(p.image)} alt={`${p.name} screenshots`} loading="lazy" />
    : <div className="media-placeholder" aria-hidden="true">{p.name}</div>;
}

function Tools({ tags }: { tags: string[] }) {
  return (
    <div className="tools">
      <span className="tools-label">Tools</span>
      <ul className="tags">{tags.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}

export default function Projects() {
  const featured = projects.filter((p) => p.slug);
  const others = projects.filter((p) => !p.slug);

  return (
    <>
      <Section id="work" eyebrow="Apps I helped ship" title="Featured" accent="Work" intro="iOS apps built with teams at Apple Developer Academy, told from the engineering side.">
        <div className="featured reveal-group">
          {featured.map((p) => (
            <article key={p.name} className="feature-card">
              <Link href={`/work/${p.slug}/`} className="feature-media"><Media p={p} /></Link>
              <div className="feature-body">
                <div className="project-meta">
                  <span className="kind">{p.kind}</span>
                  <span>{p.year} · {p.role}</span>
                </div>
                <h3>
                  {p.name}
                  {p.badge && <span className="badge">{p.badge}</span>}
                </h3>
                <p>{p.description}</p>
                <Tools tags={p.tags} />
                <div className="card-links">
                  <Link className="btn primary small" href={`/work/${p.slug}/`}>Read case study <span className="chev" aria-hidden="true">›</span></Link>
                  {p.links?.map((l) => (
                    <a key={l.href} className="btn small" href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowIcon /></a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Backends, cloud and earlier builds" title="More" accent="Projects" intro="The backend side of what I do, plus the projects that got me here.">
        <div className="project-grid reveal-group">
          {others.map((p) => (
            <article key={p.name} className="project-card">
              <div className="project-media"><Media p={p} /></div>
              <div className="project-body">
                <div className="project-meta">
                  <span className="kind">{p.kind}</span>
                  <span>{p.year}</span>
                </div>
                <h3>
                  {p.name}
                  {p.badge && <span className="badge">{p.badge}</span>}
                </h3>
                <p>{p.description}</p>
                {p.highlights.length > 0 && (
                  <details>
                    <summary>What I did</summary>
                    <ul className="points">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
                  </details>
                )}
                <Tools tags={p.tags} />
              </div>
            </article>
          ))}
        </div>
        <a className="link-more" href={profile.github} target="_blank" rel="noreferrer">
          More on GitHub <ArrowIcon />
        </a>
      </Section>
    </>
  );
}
