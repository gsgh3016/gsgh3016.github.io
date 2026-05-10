---
name: astro-github-pages-blog
description: Use in the gsgh3016.github.io repo when planning, implementing, testing, or reviewing the Astro + Tailwind CSS + MDX frontend-only GitHub Pages technology blog.
---

# Astro GitHub Pages Blog

## 핵심 규칙

이 저장소는 Astro, Tailwind CSS, MDX, GitHub Pages만 사용하는 frontend-only 정적 블로그다.

사용자에게 보내는 응답은 항상 한국어로 작성한다.

## 저장소 전제

- 제품 성격은 `gsgh3016.github.io`에서 서비스되는 개인 기술 블로그와 작업 기록이다.
- 배포는 GitHub Pages 정적 배포만 고려한다.
- 구현 스택은 Astro, Tailwind CSS, MDX, GitHub Pages로 확정한다.

## 구현 기본값

- Astro는 route, layout, content collection, 정적 빌드의 중심으로 사용한다.
- Tailwind CSS는 spacing, layout, typography, responsive state의 기본 스타일링 도구로 사용한다.
- Tailwind CSS는 PostCSS 설정으로 연결한다.
- MDX는 기술 글, 긴 작업 기록, 코드 예제가 포함된 콘텐츠의 기본 포맷으로 사용한다.
- Astro content collections로 post frontmatter schema를 검증한다.
- GitHub Pages 배포를 고려해 `base`, asset path, 404, build output을 초기에 확인한다.
- 클라이언트 JavaScript는 필요한 상호작용에만 제한한다.

## 작업 루프

1. 사용자 요청을 방문자 또는 작성자 시나리오로 번역한다.
2. 시나리오를 사용자가 실제로 보는 단계로 나눈다.
3. 각 단계에 필요한 Astro route, layout, component, content collection, MDX 필드를 연결한다.
4. happy path마다 실패, 경계, 접근성, 작성자 오류 케이스를 3-4개 계획한다.
5. 저장소 패턴에 맞춰 작은 diff로 구현한다.
6. 가장 작은 의미 있는 검증 명령을 실행한다.
7. 변경 파일, 검증 결과, 남은 위험을 한국어로 보고한다.

## 사이트 범위

기본 정보 구조:

- Home: 이름, 짧은 소개, 최근 글, 대표 글, 연락 링크.
- Posts: 제목, 날짜, 태그, 요약, 상세 route.
- Tags 또는 Categories: 주제별 탐색.
- Notes: 짧은 회고, 기술 노트, 작업 로그.
- Projects: 콘텐츠가 있을 때만 추가하는 선택 섹션.
- About: 배경, 관심 영역, 협업 방식.
- Contact: 공개 가능한 연락 채널.

요청이 없으면 모든 섹션을 한 번에 구현하지 않는다. 대신 나중에 확장하기 쉬운 content collection과 route 구조를 유지한다.

## 콘텐츠 모델

초기 콘텐츠는 로컬 MDX와 Astro content collections를 우선한다.

- Post: 제목, 날짜, 요약, 본문, 태그, draft 여부.
- Profile: 이름, 역할, 소개, 관심 영역, 공개 링크.
- Project: 제목, 기간, 역할, 문제, 접근, 결과, 기술, 링크.

작성자 오류로 고려할 항목:

- 누락된 제목이나 요약.
- 잘못된 날짜 형식.
- 비어 있는 태그 배열.
- 배포 경로에서 깨지는 이미지나 내부 링크.
- 초안 글이 공개 목록에 노출되는 경우.

## 디자인과 UX

시각 및 정보 설계의 소스 오브 트루스는 `DESIGN.md`다.

핵심 제약:

- 첫 viewport에서 사이트 주인과 목적이 분명해야 한다.
- 일반적인 마케팅 문구보다 실제 글, 작업 기록, 링크를 우선한다.
- 카드 중첩, 장식용 blob, 단일 색조 반복 팔레트는 피한다.
- 모바일과 데스크톱에서 텍스트가 읽히고 겹치지 않아야 한다.
- 반복 카드, grid, navigation에는 안정적인 layout 제약을 둔다.
- 외부 링크는 시각적으로 구분되고 안전해야 한다.

## 검증

로컬 실행과 테스트 베이스라인의 사용자-facing 기준은 `README.md`를 따른다.

문서만 수정한 경우:

- `git diff --check`
- 필요 시 trailing whitespace 검색

Astro 프로젝트가 초기화된 뒤에는 관련 범위에 맞춰 아래 명령을 사용한다.

- `npm run check` 또는 `astro check`
- `npm run build`
- 필요 시 `npm run dev`로 로컬 미리보기 확인
- 필요 시 `npm run preview`로 정적 빌드 결과 확인

프로젝트가 아직 초기화되지 않아 명령을 실행할 수 없으면 그 사실을 그대로 보고한다.

## 보안과 공개 저장소 위생

- 토큰, credential, 비공개 개인정보, machine-specific secret을 커밋하지 않는다.
- source code나 공개 콘텐츠에 로컬 절대 경로를 하드코딩하지 않는다.
- 게시되는 콘텐츠와 asset은 기본적으로 공개된다고 본다.
