import type { ReactNode } from "react";

export default function Section({ id, eyebrow, title, accent, intro, children }: { id: string; eyebrow: string; title: string; accent?: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <header className="reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="section-title">{title}{accent && <> <span className="accent-text">{accent}</span></>}</h2>
          {intro && <p className="section-intro">{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}
