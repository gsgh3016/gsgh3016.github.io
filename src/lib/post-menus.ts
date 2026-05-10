export const postMenus = [
  {
    slug: "front-end",
    koLabel: "프론트",
    enLabel: "Frontend",
    koDescription: "UI, Astro, CSS, 접근성처럼 화면과 사용자 경험에 닿는 기록입니다.",
    enDescription: "Notes on UI, Astro, CSS, accessibility, and user-facing experience.",
  },
  {
    slug: "backend",
    koLabel: "백엔드",
    enLabel: "Backend",
    koDescription: "API, 데이터 모델, 테스트 기준처럼 서비스 내부 동작을 다룹니다.",
    enDescription: "Notes on APIs, data models, tests, and internal service behavior.",
  },
  {
    slug: "infra",
    koLabel: "인프라",
    enLabel: "Infra",
    koDescription: "배포, GitHub Pages, 자동화, 운영 환경에 관한 기록입니다.",
    enDescription: "Notes on deployment, GitHub Pages, automation, and operations.",
  },
  {
    slug: "ai",
    koLabel: "AI",
    enLabel: "AI",
    koDescription: "AI 도구를 실제 개발 흐름에 붙이며 남긴 판단과 검증입니다.",
    enDescription: "Notes on applying AI tools to real development workflows.",
  },
  {
    slug: "logs",
    koLabel: "로그",
    enLabel: "Logs",
    koDescription: "작업 일지, 의사결정, 블로그 운영 규칙을 짧게 남깁니다.",
    enDescription: "Short work logs, decisions, and blog operating notes.",
  },
] as const;

export type PostMenu = (typeof postMenus)[number];
export type PostMenuSlug = PostMenu["slug"];
export type SupportedPostLocale = "ko" | "en";

export function isPostMenuSlug(value: string): value is PostMenuSlug {
  return postMenus.some((menu) => menu.slug === value);
}

export function getPostMenu(slug: string): PostMenu {
  const menu = postMenus.find((item) => item.slug === slug);

  if (!menu) {
    throw new Error(
      `알 수 없는 게시물 메뉴입니다: ${slug}. src/lib/post-menus.ts에 먼저 등록하세요.`,
    );
  }

  return menu;
}

export function getPostMenuLabel(
  menu: PostMenu,
  locale: SupportedPostLocale = "ko",
) {
  return locale === "en" ? menu.enLabel : menu.koLabel;
}

export function getPostMenuDescription(
  menu: PostMenu,
  locale: SupportedPostLocale = "ko",
) {
  return locale === "en" ? menu.enDescription : menu.koDescription;
}
