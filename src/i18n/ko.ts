export const locale = "ko";

export const home = {
  pageTitle: "강감찬 기술 블로그",
  metaDescription:
    "개발 기록, 기술 글, 작업 로그를 정리하는 강감찬의 개인 기술 블로그입니다.",
  skipLink: "본문으로 건너뛰기",
  headerLabel: "사이트 헤더",
  homeLabel: "gsgh3016.github.io 홈",
  homeHref: "/",
  categoryNavLabel: "글 카테고리",
  directActionsLabel: "헤더 작업",
  languageToggleLabel: "언어 변경",
  brandMark: "G",
  categories: [
    { label: "프론트", href: "#front-end" },
    { label: "백엔드", href: "#backend" },
    { label: "인프라", href: "#infra" },
    { label: "AI", href: "#ai" },
    { label: "로그", href: "#logs" },
  ],
  directActions: {
    github: "GitHub",
  },
  hero: {
    kicker: "Public notes for building, debugging, and shipping.",
    title: ["강감찬 기술 블로그"],
    lede:
      "프론트엔드, 백엔드, 인프라, AI 활용 기록을 실제 판단과 검증 중심으로 남깁니다.",
    documentLabel: "PR 문서 다운로드",
  },
  documents: [
    {
      label: "이력서",
      href: "/downloads/resume.md",
      download: "gsgh3016-resume.md",
    },
    {
      label: "포트폴리오",
      href: "/downloads/portfolio.md",
      download: "gsgh3016-portfolio.md",
    },
  ],
} as const;
