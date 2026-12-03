import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-tagline">{profile.tagline}</p>
        <p className="muted">© {new Date().getFullYear()} {profile.name}</p>
      </div>
    </footer>
  );
}
