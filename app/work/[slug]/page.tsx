import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Contact from "@/components/Contact";
import Fill from "@/components/Fill";
import Footer from "@/components/Footer";
import { ArrowIcon } from "@/components/Icons";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import { caseStudies } from "@/data/caseStudies";
import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => caseStudies.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const c = caseStudies.find((x) => x.slug === slug);
  return c ? { title: `${c.name} · ${profile.name}`, description: c.subtitle } : {};
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const i = caseStudies.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const c = caseStudies[i];
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <>
      <Nav />
      <main className="case">
        <div className="container narrow">
          <Link href="/#work" className="back">← All work</Link>
          <p className="eyebrow">{c.role}</p>
          <h1>{c.name}</h1>
          <p className="tagline">{c.subtitle}</p>
          <div className="card-links">
            {c.links.map((l) => (
              <a key={l.href} className="btn primary small" href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowIcon /></a>
            ))}
            <a className="btn small" href={c.credit.href} target="_blank" rel="noreferrer">Design case study <ArrowIcon /></a>
          </div>
        </div>

        <div className="container">
          <div className="case-hero reveal">
            {c.image
              ? <img src={asset(c.image)} alt={c.imageAlt} />
              : <div className="media-placeholder">Add screenshots: public/images/{c.slug}.jpg</div>}
          </div>
        </div>

        <div className="container narrow case-body">
          <section className="reveal">
            <h2>My contribution</h2>
            <ul className="points">{c.contribution.map((t) => <li key={t}><Fill text={t} /></li>)}</ul>
          </section>

          <section className="reveal">
            <h2>At a glance</h2>
            <dl className="glance">
              {c.glance.map((g) => (
                <div key={g.label}><dt>{g.label}</dt><dd><Fill text={g.value} /></dd></div>
              ))}
            </dl>
          </section>

          <section className="reveal">
            <h2>Key decisions</h2>
            <ol className="decisions">
              {c.decisions.map((d) => (
                <li key={d.title}><h3>{d.title}</h3><p><Fill text={d.body} /></p></li>
              ))}
            </ol>
          </section>

          <section className="reveal">
            <h2>Results</h2>
            <ul className="points">{c.results.map((t) => <li key={t}><Fill text={t} /></li>)}</ul>
          </section>

          <section className="reveal">
            <h2>What&apos;s next</h2>
            <p><Fill text={c.next} /></p>
          </section>

          <p className="credit">
            Built by a team of six at Apple Developer Academy @ BINUS.{" "}
            <a href={c.credit.href} target="_blank" rel="noreferrer">{c.credit.text} <ArrowIcon size={14} /></a>
          </p>

          <Link href={`/work/${next.slug}/`} className="next-case">
            <span className="muted">Next case study</span>
            <strong>{next.name} <ArrowIcon /></strong>
          </Link>
        </div>
        <Contact />
      </main>
      <Footer />
      <Reveal />
    </>
  );
}
