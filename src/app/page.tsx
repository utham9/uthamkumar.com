import type { Metadata } from "next";
import Link from "next/link";
import { stats, coreStack } from "@/lib/data";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Utham Kumar — Forward-Deployed Engineer, Agentic AI" },
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <section className="screen hero">
      <h1 className="hero-name">{site.name}</h1>

      <p className="hero-claim">
        <span className="hero-claim-em">Forward-Deployed Engineer.</span>{" "}
        I embed with business teams and ship agentic AI to production.
      </p>

      <p className="hero-credentials">
        14+ years in engineering · Led 25+ engineers · Hyderabad, India
      </p>

      <div className="hero-ctas">
        <Link className="btn-cta" href="/contact">
          Start a conversation
        </Link>
        <Link className="btn-ghost" href="/projects">
          See shipped work →
        </Link>
      </div>

      <div className="stat-grid">
        {stats.map((s) => (
          <div className="stat-cell" key={s.l}>
            <div className="stat-n">{s.n}</div>
            <div className="stat-l">{s.l}</div>
          </div>
        ))}
      </div>

      <span className="section-label">Tech stack</span>
      <h2 className="h-screen-title">Tools I use to ship</h2>
      <div className="tag-row" style={{ marginBottom: "64px" }}>
        {coreStack.map((t) => (
          <span className="tag" key={t}>
            {t}
          </span>
        ))}
      </div>

      <div className="resume-panel">
        <div>
          <div className="resume-title">Résumé</div>
          <div className="resume-note">
            Full career history — 14 years, five global clients.
          </div>
        </div>
        {/* `download` saves the file where honoured; target keeps browsers that
            ignore it (in-app/embedded webviews) from replacing the page. */}
        <a
          className="btn-cta"
          href={site.resumePdf}
          download
          target="_blank"
          rel="noopener noreferrer"
        >
          Download PDF ↓
        </a>
      </div>
    </section>
  );
}
