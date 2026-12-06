// Central profile / contact constants (résumé-derived, static).
// Single source of truth for links used across the terminal, contact and footer.

export const site = {
  name: "Utham Kumar N S",
  moniker: "Utham Kumar",
  url: "https://uthamkumar.com",
  role: "// FORWARD_DEPLOYED.ENGINEER",
  location: "HYDERABAD · IN",
  domain: "uthamkumar.com",
  domainLabel: "UTHAMKUMAR.COM",
  bio:
    "Forward-deployed engineer with 14+ years embedding with business teams to ship production systems. " +
    "I take agentic AI from whiteboard to production — LangGraph multi-agent platforms, RAG agents " +
    "and LLM integrations that move real delivery metrics.",

  email: "uthamkmr@gmail.com",
  phone: "+91 99729 74000",

  github: "https://github.com/utham9",
  githubHandle: "github.com/utham9",
  linkedin: "https://www.linkedin.com/in/uthamkmr",
  linkedinHandle: "linkedin.com/in/uthamkmr",

  // Static asset. Currently wired to the résumé PDF committed at project root
  // (copied into /public). TODO: swap for the final résumé export when supplied.
  resumePdf: "/uthamkumar-resume.pdf",
} as const;
