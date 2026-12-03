import { profile } from "@/data/profile";
import { asset } from "@/lib/asset";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "./Icons";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact-card reveal">
          <p className="eyebrow">Contact</p>
          <h2 className="section-title">Need an iOS engineer who can also <span className="accent-text">build the API?</span></h2>
          <p className="section-intro">
            {profile.openTo}. The fastest way to reach me is email.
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
      </div>
    </section>
  );
}
