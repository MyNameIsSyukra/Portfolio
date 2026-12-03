import Link from "next/link";
import { profile, stats } from "@/data/profile";
import { asset } from "@/lib/asset";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

const chips = ["Swift", "SwiftUI", "Go", "Express.js"];

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="status"><span className="dot" />{profile.kicker}</p>
          <h1>I&apos;m <span className="accent-text">{profile.shortName}</span></h1>
          <p className="tagline">{profile.tagline}</p>
          <div className="actions">
            <Link className="btn primary" href="/#work">See my work <span className="chev down" aria-hidden="true">›</span></Link>
            <a className="btn" href={asset(profile.cv)} download>
              <DownloadIcon /> Download CV
            </a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={18} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={18} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon size={18} /></a>
          </div>
        </div>
        <div className="photo-wrap">
          <img className="photo" src={asset(profile.photo)} alt={`Portrait of ${profile.name}`} width={420} height={516} />
          <ul className="chips" aria-label="Main tools">
            {chips.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
      <div className="container">
        <p className="muted hero-summary reveal">{profile.summary}</p>
        <ul className="stats reveal-group">
          {stats.map((s) => (
            <li key={s.label}>
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
