import type { Metadata } from "next";
import { ContactTerminal } from "@/components/ContactTerminal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Utham Kumar — email uthamkmr@gmail.com, connect on LinkedIn, follow on GitHub or download the résumé. Interactive terminal included.",
  alternates: { canonical: "/contact" },
};

// Rendered server-side beneath the terminal so every destination is real,
// crawlable HTML rather than something hidden behind a terminal command.
const links = [
  {
    name: "Email",
    handle: site.email,
    cta: "Write",
    desc: "Consulting, speaking or mentoring — the most direct line to me.",
    url: `mailto:${site.email}`,
  },
  {
    name: "LinkedIn",
    handle: site.linkedinHandle,
    cta: "Connect",
    desc: "Career history, recommendations and posts on shipping agentic AI.",
    url: site.linkedin,
  },
  {
    name: "GitHub",
    handle: site.githubHandle,
    cta: "Follow",
    desc: "Automation frameworks, agent experiments and open-source tinkering.",
    url: site.github,
  },
  {
    name: "Résumé",
    handle: "PDF · download",
    cta: "Get",
    desc: "Full history, achievements and certifications in a printable one-pager.",
    url: site.resumePdf,
  },
];

export default function ContactPage() {
  return (
    <section className="screen">
      <span className="section-label">Contact</span>
      <h2 className="h-screen-title">Let&rsquo;s build something that ships</h2>
      <p className="lede">
        Have a workflow that agents could own? I embed with your team, build it,
        and stay until it runs in production.
      </p>
      <div className="grid-hair">
        {links.map((l) => (
          <a
            className="linkcard"
            key={l.name}
            href={l.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="linkcard-head">
              <span className="link-name">{l.name}</span>
              <span className="link-cta">{l.cta}</span>
            </div>
            <div className="link-handle">{l.handle}</div>
            <p className="link-desc">{l.desc}</p>
          </a>
        ))}
      </div>

      <ContactTerminal />
    </section>
  );
}
