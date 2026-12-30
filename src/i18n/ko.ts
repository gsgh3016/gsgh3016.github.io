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
  languageUnavailableLabel: "영어 번역 없음",
  brandMark: "G",
  categories: [
    { label: "전체", href: "/posts/" },
    { label: "프론트", href: "/posts/front-end/" },
    { label: "백엔드", href: "/posts/backend/" },
    { label: "인프라", href: "/posts/infra/" },
    { label: "AI", href: "/posts/ai/" },
    { label: "로그", href: "/posts/logs/" },
  ],
  directActions: {
    github: "GitHub",
  },
  headerToggle: {
    collapseLabel: "접기",
    expandLabel: "펼치기",
  },
  menu: {
    buttonLabel: "메뉴",
  },
  hero: {
    kicker: "Public notes for building, debugging, and shipping.",
    title: ["강감찬 기술 블로그"],
    lede:
      "프론트엔드, 백엔드, 인프라, AI 활용 기록을 실제 판단과 검증 중심으로 남깁니다.",
    actionsLabel: "글 탐색",
  },
  actions: [
    { label: "전체 글 보기", href: "/posts/" },
    { label: "작업 로그", href: "/posts/logs/" },
  ],
  posts: {
    indexTitle: "글 목록",
    indexDescription: "강감찬 기술 블로그의 전체 게시물 목록입니다.",
    recentTitle: "최근 게시물",
    tagsLabel: "태그",
    metadataLabel: "게시물 메타데이터",
    tocTitle: "목차",
    sort: {
      ariaLabel: "게시물 정렬",
      label: "정렬",
      latest: "최신 순",
      oldest: "오래된 순",
    },
    emptyAll: {
      title: "아직 공개된 글이 없습니다.",
      description: "새 글이 공개되면 이곳에서 읽을 수 있습니다.",
    },
    emptyMenu: {
      title: "이 메뉴에는 아직 공개된 글이 없습니다.",
      allPosts: "전체 글 보기",
    },
    menuPageTitleSuffix: " 글",
    menuDescriptionPrefix: "강감찬 기술 블로그의 ",
    menuDescriptionSuffix: " 메뉴 게시물 목록입니다.",
    menuListLabelSuffix: " 게시물 목록",
  },
} as const;
