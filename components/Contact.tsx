import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container contact-inner">
        <p className="eyebrow">Contact</p>
        <h2 className="section-title">Let&apos;s build something together</h2>
        <p className="lead">
          I&apos;m looking for software engineering roles in iOS and backend development.
          The fastest way to reach me is email.
        </p>
        <a className="btn primary big" href={`mailto:${profile.email}`}>
          <MailIcon /> {profile.email}
        </a>
        <div className="contact-links">
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><LinkedInIcon /> LinkedIn</a>
          <a href={profile.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
          <a href={asset(profile.cv)} download><DownloadIcon /> CV (PDF)</a>
        </div>
      </div>
      <footer className="container footer">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </section>
  );
}
