# gsgh3016.github.io

Astro, Tailwind CSS, MDX, GitHub Pages로 구성할 개인 기술 블로그 저장소다.

## 현재 상태

- 구현 스택은 Astro, Tailwind CSS, MDX, GitHub Pages로 확정했다.
- 현재 첫 페이지는 대형 타이포그래피 히어로, 게시글 카테고리 헤더, GitHub direct action, 이력서/포트폴리오 다운로드 버튼을 보여준다.
- 한국어를 기본 locale로 두고, 영어는 `/en/`에서 제공한다. locale별 홈 문자열은 `src/i18n/`에 분리되어 있다.
- 로컬 실행과 검증 명령은 아래 베이스라인을 기준으로 구성한다.

## 로컬 준비

필수 도구:

- Node.js LTS
- npm

초기 설치:

```bash
npm install
```

## 로컬 실행

개발 미리보기:

```bash
npm run dev
```

정적 빌드 결과 미리보기:

```bash
npm run build
npm run preview
```

## 테스트 베이스라인

모든 기능 변경 전후로 아래 순서의 검증을 기본값으로 둔다.

```bash
npm run check
npm run build
git diff --check
```

각 명령의 역할:

- `npm run check`: Astro content collections, TypeScript, MDX/frontmatter 오류를 확인한다.
- `npm run build`: GitHub Pages에 배포 가능한 정적 산출물이 생성되는지 확인한다.
- `git diff --check`: trailing whitespace와 diff 공백 오류를 확인한다.

`package.json` scripts는 로컬 재현성을 위해 Astro telemetry를 비활성화해서 실행한다.
Tailwind CSS는 `postcss.config.mjs`를 통해 연결한다.
Astro 호환성 기준에 맞춰 Vite는 `package.json` overrides로 7.x를 사용한다.

문서만 수정한 경우:

```bash
git diff --check
```

필요하면 trailing whitespace를 별도로 확인한다.

```bash
rg -n "[ \t]+$" README.md AGENTS.md DESIGN.md .codex .memory
```

## 작성자 QA 기준

새 글이나 MDX 콘텐츠를 추가할 때 확인할 항목:

- 게시물 원본은 레포 최상위 `posts/<menu>/<YYMMDD>-<slug>/main.mdx`에 둔다.
- 영어 번역 본문은 같은 글 폴더 안의 `main-en.mdx`에 둔다.
- 이미지, 음악, 다운로드 파일은 해당 글 폴더 안의 `images/`, `audio/`, `files/` 등에 함께 둔다.
- `<menu>` 값은 `src/lib/post-menus.ts`에 등록된 메뉴 slug와 일치해야 한다.
- 제목, 날짜, 요약, 태그가 frontmatter schema를 통과한다.
- `main.mdx`의 `date`는 `YYYY-MM-DDTHH:mm:ss+09:00` 형식으로 시, 분, 초까지 적고, 날짜는 글 폴더 앞 6자리 `YYMMDD`와 일치한다.
- 초안 글은 공개 목록에 노출되지 않는다.
- 코드 블록이 모바일 화면을 깨뜨리지 않는다.
- 이미지와 내부 링크가 GitHub Pages 배포 경로에서도 깨지지 않는다.
- 글 목록, 글 상세, 태그 탐색에서 날짜와 태그 표시가 일관된다.

## GitHub Pages 배포 기준

Astro 설정과 배포 흐름은 아래를 만족해야 한다.

- `site`는 공개 사이트 URL과 일치한다.
- 필요한 경우 `base`를 GitHub Pages 경로에 맞춘다.
- `.github/workflows/deploy.yml`은 `master` push와 수동 실행에서 Astro 정적 빌드를 만들고 GitHub Pages artifact로 배포한다.
- pull request에서는 같은 workflow가 `npm run check`와 `npm run build`까지만 실행한다.
- GitHub repository Settings > Pages > Build and deployment > Source는 `GitHub Actions`로 설정해야 한다.
- 404 페이지와 내부 링크가 정적 배포 환경에서 동작한다.

## 관련 문서

- 작업 가이드 목차: `AGENTS.md`
- 디자인 기준: `DESIGN.md`
- 구현 스킬: `.codex/skills/astro-github-pages-blog/SKILL.md`
- 메모리 운영 스킬: `.codex/skills/repo-memory/SKILL.md`
- 현재 작업 상태: `.memory/issues/current-action-items.md`
