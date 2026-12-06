import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { TopNav } from "@/components/TopNav";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Utham Kumar — Forward-Deployed Engineer, Agentic AI",
    template: "%s — Utham Kumar",
  },
  description:
    "Utham Kumar N S is a forward-deployed engineer with 14+ years shipping production systems with business teams — LangGraph multi-agent platforms, RAG agents and LLM integrations.",
  keywords: [
    "Utham Kumar",
    "Utham Kumar N S",
    "Forward-Deployed Engineer",
    "Agentic AI",
    "LangGraph",
    "RAG",
    "LLM integration",
    "AI engineering",
    "Hyderabad",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  robots: { index: true, follow: true },
  verification: {
    google: "RlGGQyGrIcMOpbfuyrm7YsSaFMe3AgZbgJVL2QYFieo",
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: "Utham Kumar",
    title: "Utham Kumar — Forward-Deployed Engineer, Agentic AI",
    description:
      "Shipping agentic AI into production — LangGraph multi-agent platforms, RAG agents and LLM integrations.",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Utham Kumar — Forward-Deployed Engineer, Agentic AI",
    description:
      "Forward-deployed engineer — agentic AI, shipped to production.",
  },
};

// Structured data: tells Google this site is the canonical page for the
// person "Utham Kumar". Employer name intentionally omitted (privacy).
const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    alternateName: ["Utham Kumar", "Utham Kumar NS"],
    url: site.url,
    jobTitle: "Vice President",
    description:
      "Forward-deployed engineer with 14+ years shipping production systems and agentic AI platforms.",
    email: `mailto:${site.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Hyderabad",
      addressCountry: "IN",
    },
    sameAs: [site.linkedin, site.github],
    knowsAbout: [
      "Forward-deployed engineering",
      "Agentic AI",
      "LLM integration",
      "LangGraph",
      "RAG architectures",
      "Prompt engineering",
      "CI/CD",
      "Service virtualization",
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Utham Kumar",
    url: site.url,
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <div className="glow glow-left" aria-hidden />
        <div className="glow glow-right" aria-hidden />
        <div className="shell">
          <TopNav />
          <main className="main">{children}</main>
          <footer className="footer">
            <span>© {new Date().getFullYear()} {site.name}</span>
            <span>{site.domain}</span>
          </footer>
        </div>
      </body>
    </html>
  );
}
