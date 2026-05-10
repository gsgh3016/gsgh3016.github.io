# 게시물 콘텐츠 규칙

게시물 템플릿과 화면 구성은 `src/` 아래 Astro 파일에서 관리하고, 실제 글과 첨부 콘텐츠는 레포 최상위 `posts/`에서 관리한다.

## 디렉터리 구조

```text
posts/
  <menu>/
    <YYMMDD>-<slug>/
      main.mdx
      main-en.mdx
      images/
      audio/
      files/
```

- `<menu>`는 `src/lib/post-menus.ts`에 등록된 값만 사용한다.
- `<YYMMDD>-<slug>`는 예를 들어 `260510-post-page-convention`처럼 쓴다.
- `main.mdx`는 한국어 원문이다.
- 영어 번역 본문은 같은 글 폴더 안에 `main-en.mdx` 파일로 둔다.
- 모든 MDX의 frontmatter `date`는 `YYYY-MM-DDTHH:mm:ss+09:00`처럼 시, 분, 초까지 적고, 날짜는 폴더 앞 6자리와 일치해야 한다.
- 번역 MDX의 frontmatter `menu`, `date`, `draft`는 원문과 맞춘다.
- 번역 MDX의 `contentLocale`은 해당 언어 코드로 적는다. 예: `contentLocale: "en"`
- 이미지, 음악, 첨부 파일은 글 폴더 안에 함께 둔다.
