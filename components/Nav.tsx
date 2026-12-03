import Link from "next/link";
import { profile } from "@/data/profile";
import ThemeToggle from "./ThemeToggle";

const links = [
  ["Work", "/#work"],
  ["Experience", "/#experience"],
  ["Skills", "/#skills"],
  ["Contact", "/#contact"],
];

export default function Nav() {
  return (
    <header className="nav">
      <div className="container nav-inner">
        <Link href="/" className="logo">
          {profile.shortName}<span>.</span>
        </Link>
        <div className="nav-right">
          <nav aria-label="Main">
            {links.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
