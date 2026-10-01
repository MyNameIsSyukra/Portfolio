import { profile, stats } from "@/data/profile";
import { asset } from "@/lib/asset";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div>
          <p className="status"><span className="dot" />{profile.openTo}</p>
          <h1>
            Hi, I&apos;m {profile.shortName}.
            <span className="hero-role">{profile.role}</span>
          </h1>
          <p className="lead">{profile.bio}</p>
          <p className="muted">{profile.summary}</p>
          <div className="actions">
            <a className="btn primary" href="#projects">View projects</a>
            <a className="btn" href={asset(profile.cv)} download>
              <DownloadIcon /> Download CV
            </a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedInIcon size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><MailIcon size={20} /></a>
          </div>
        </div>
        <div className="photo-wrap">
          <div className="photo-blob" aria-hidden="true" />
          <img className="photo" src={asset(profile.photo)} alt={`Portrait of ${profile.name}`} width={420} height={516} />
        </div>
      </div>
      <div className="container">
        <ul className="stats">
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
