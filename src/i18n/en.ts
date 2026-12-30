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
  languageUnavailableLabel: "Korean translation unavailable",
  brandMark: "G",
  categories: [
    { label: "All", href: "/en/posts/" },
    { label: "Frontend", href: "/en/posts/front-end/" },
    { label: "Backend", href: "/en/posts/backend/" },
    { label: "Infra", href: "/en/posts/infra/" },
    { label: "AI", href: "/en/posts/ai/" },
    { label: "Logs", href: "/en/posts/logs/" },
  ],
  directActions: {
    github: "GitHub",
  },
  headerToggle: {
    collapseLabel: "Collapse",
    expandLabel: "Expand",
  },
  menu: {
    buttonLabel: "Menu",
  },
  hero: {
    kicker: "Public notes for building, debugging, and shipping.",
    title: ["Kang Gamchan", "Tech Blog"],
    lede: "I write about frontend, backend, infrastructure, and AI workflows through real decisions, tradeoffs, and verification.",
    actionsLabel: "Explore posts",
  },
  actions: [
    { label: "All posts", href: "/en/posts/" },
    { label: "Work logs", href: "/en/posts/logs/" },
  ],
  posts: {
    indexTitle: "Posts",
    indexDescription: "All published posts from Kang Gamchan's tech blog.",
    recentTitle: "Recent Posts",
    tagsLabel: "Tags",
    metadataLabel: "Post metadata",
    tocTitle: "Table of Contents",
    sort: {
      ariaLabel: "Post sorting",
      label: "Sort",
      latest: "Latest",
      oldest: "Oldest",
    },
    emptyAll: {
      title: "No published posts yet.",
      description: "New posts will appear here when published.",
    },
    emptyMenu: {
      title: "No published posts in this menu yet.",
      allPosts: "All posts",
    },
    menuPageTitleSuffix: " Posts",
    menuDescriptionPrefix: "Posts in the ",
    menuDescriptionSuffix: " menu on Kang Gamchan's tech blog.",
    menuListLabelSuffix: " post list",
  },
} as const;
