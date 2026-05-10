export const locale = "en";

export const home = {
  pageTitle: "Kang Gamchan Tech Blog",
  metaDescription:
    "Kang Gamchan's personal tech blog for engineering notes, technical writing, and work logs.",
  skipLink: "Skip to content",
  headerLabel: "Site header",
  homeLabel: "gsgh3016.github.io home",
  homeHref: "/en/",
  categoryNavLabel: "Post categories",
  directActionsLabel: "Header actions",
  languageToggleLabel: "Change language",
  brandMark: "G",
  categories: [
    { label: "Frontend", href: "#front-end" },
    { label: "Backend", href: "#backend" },
    { label: "Infra", href: "#infra" },
    { label: "AI", href: "#ai" },
    { label: "Logs", href: "#logs" },
  ],
  directActions: {
    github: "GitHub",
  },
  hero: {
    kicker: "Public notes for building, debugging, and shipping.",
    title: ["Kang Gamchan", "Tech Blog"],
    lede: "I write about frontend, backend, infrastructure, and AI workflows through real decisions, tradeoffs, and verification.",
    documentLabel: "Profile document downloads",
  },
  documents: [
    {
      label: "Resume",
      href: "/downloads/resume.md",
      download: "gsgh3016-resume.md",
    },
    {
      label: "Portfolio",
      href: "/downloads/portfolio.md",
      download: "gsgh3016-portfolio.md",
    },
  ],
} as const;
