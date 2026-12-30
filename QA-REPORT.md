# 블로그 QA 보고서

## 공개 배포 후 재검

**2026-12-30 12:57 KST에 [공개 블로그](https://gsgh3016.github.io/) 배포가 완료됐다.** 수정했던 방문자 문제 21건은 공개본에서 재현되지 않았다. 작성자 문제 6건은 배포 커밋을 격리해 다시 검사했고 36개 입력이 모두 예상대로 처리됐다. 비로그인으로 열 수 없는 외부 참조 5개와 Firefox 기동 실패는 검증 범위에서 분리했다.

[공개 경로별 결과](.memory/quality/e2e/BLOG-20261230/pages-live.md) · [실행 시나리오](.memory/quality/e2e/BLOG-20261230/test_scenario.md) · [공개 화면 27장](#공개-화면-증거) · [수정 내역과 로컬 결과](#배포-전-로컬-재검) · [최초 진단](#최초-진단)

### 검증 대상

|구분|확인 결과|
|---|---|
|수정 커밋|[0c9a3409](https://github.com/gsgh3016/gsgh3016.github.io/commit/0c9a340982067fdface38f1e7be9d02b0608918d) · `master` · 134개 파일|
|배포|[GitHub Actions 실행 52674894943](https://github.com/gsgh3016/gsgh3016.github.io/actions/runs/52674894943) · [빌드](https://github.com/gsgh3016/gsgh3016.github.io/actions/runs/52674894943/job/163014723433)와 [Pages 배포](https://github.com/gsgh3016/gsgh3016.github.io/actions/runs/52674894943/job/163015044033) 모두 성공|
|원격 빌드|Node.js 22.24.0 · npm 10.9.9 · Astro 진단 오류와 경고 0건 · 일반 225개와 404 화면 1개 생성|
|배포 파일|`github-pages` 아티팩트 `18209860610` · SHA-256 `f692cabb01fdb6e2f6a10610525d1ee2eae5dcfa4875a01c037edd4727351596` · 빌드와 배포 로그의 아티팩트 ID 일치|
|실제 응답|일반 HTML 225개, `404.html`, 그림 253개, CSS·PDF·WAV 각 1개를 비로그인으로 받았다. 482개 모두 HTTP 200이며 응답 본문이 배포 전 로컬 빌드와 바이트 단위로 일치했다. 호스팅 설정용 `.nojekyll`은 제외했다.|

### H1–H6 결과

|시나리오와 관련 항목|공개 배포 후 측정|판정|
|---|---|---|
|H1 홈 · F03|한국어·영어 홈에서 전체 글과 작업 로그 버튼을 각각 두 번씩 눌렀다. 해당 언어의 실제 목록에 도착했다. 임시 다운로드 링크는 0개다. 프로필 GET은 200이며 일반 클릭·링크 클릭·모션 감소를 구분했다.|충족. 이력서·포트폴리오 제공은 보류|
|H2 메뉴·키보드 · F02·11·12·18|두 엔진에서 각각 17개 화면 폭과 두 언어를 확인했다. 전체와 다섯 주제, 로고 복귀, 건너뛰기, Escape, 상태 저장 실패와 JS 비활성 시에도 글에 도달했다. 헤더 실측과 CSS 변수는 72→56→56→56→72px로 일치했다. 포커스 대비는 약 6.03 대 1이다.|충족. macOS WebKit에서는 링크 이동에 Option+Tab 사용|
|H3 목록 · F05·10·14·15|엔진별 56개 목록과 카드 927개의 수량·구성·순서를 확인했다. 첫 글 51개와 80번째 글 두 정렬 방향을 각 엔진에서 열고 복귀했다. 106회 모두 같은 글·포커스·위치가 복원됐고 최대 오차는 0px였다. 빈 목록 5개×2엔진에서 전체 글 이동 10회는 별도다.|충족|
|H4 상세 · F01·04·13·16·17·21|미번역 글 163개에서 잘못된 링크가 사라졌다. 전환 가능한 22개 페이지를 왕복했고, 번역된 글 2개의 11개 절을 각 엔진에서 왕복했다. 기존 목차 주소 728개가 유지됐고 현재 목차 764개에서 가림 0건, 최소 여백 23.5px였다. 없는 주소 4개가 HTTP 404를 유지하고 복구 링크 16회는 모두 200이었다.|충족|
|H5 본문·첨부 · F06–09·19·20|그림 256개 디코딩, 본문 목록 494개와 항목 1,087개, 표 11개, 수식 133개, 코드 블록 240개, 접기 4곳을 확인했다. 표·수식·코드는 필요한 곳에서 내부 스크롤이 작동했다. 내부 링크 9,707개에서 대상 누락은 0건이다. 해시 링크 989개는 목차 764개와 본문 건너뛰기 225개다.|내부 기준 충족. 외부 403은 미확인|
|H6 게시 · A01–06|배포 커밋의 소스·설정·잠금 파일을 대조하고 [검사 스크립트](qa/author.py)로 [입력 36개](.memory/quality/e2e/BLOG-20261230/pages-after.md#작성자-입력-회귀-36건)를 다시 빌드했다. 정상 5건 생성, 잘못된 입력 31건 거부였다. 별도 진단 6건은 성공 3건·거부 3건이다. 합성 글의 단건·동률·번역 시각과 대표 이미지 표시도 두 엔진에서 재검했다.|격리 검사 충족. 공개 서버에 합성 글을 올리지 않음|

### 실측 해석과 남은 범위

- **화면과 이동** — Playwright 1.60.0, Chromium 148.0.7778.96의 1440×900 화면에서 225개 경로를 열었다. Chromium과 WebKit 26.4에서 390×844와 320×844로 225개씩 다시 열었다. 총 1,125회 직접 진입은 모두 200이었고 모바일 900회에서 문서 폭 초과는 0건이었다. 별도 오류 경로 4개는 이 집계에서 제외했다. 슬래시를 생략한 목록·영문 상세와 정렬 쿼리 주소는 모두 301 후 200으로 도착했다. 정렬 쿼리와 첫 글은 유지됐다.
- **표시 지연** — 첫 목차 이동 직후 그림이 보이지 않은 캡처가 있어 새 컨텍스트로 6회 측정했다. 초기에 2회 로딩 중이었고, 6회 모두 클릭 후 37.5–290.5ms 시점에 그림을 확인했다. 제목 좌표와 그림 높이는 움직이지 않았다. 별도로 그림 응답을 보류한 첨부 예제의 캡션도 전후 y=502.19px였다.
- **첨부** — 한국어·영어와 두 엔진을 조합한 PDF 응답 4건이 원본과 같은 파일이었다. 첫 캡처에서 뷰어 본문이 늦게 나타나 전체 Chromium에서 로딩 후 새 탭과 실제 1쪽 표시를 다시 확인했다. WebKit의 내장 PDF 화면은 미확인이다. WAV는 두 언어·두 엔진에서 음소거 상태로 1.2초까지 재생됐다. 브라우저 안에서만 그림·음원·PDF 응답을 404로 바꾼 뒤 정상 응답을 복원하고 재진입해 다시 로드되는 것을 확인했다.
- **외부 의존성** — 외부 목적지 70개 중 65개가 200이었다. ACM·Tistory·Software Engineering Stack Exchange·Stack Overflow·WikiDocs 각 1개는 반복 GET과 비로그인 브라우저에서 403이었다. 실제 열람 여부를 단정할 수 없다. Firefox는 별도 프로필에서 40초 안에 시작하지 못했다. 실제 휴대폰, 스크린 리더, 음질은 검사하지 않았다.
- **검사 보정과 교차 검토** — 번역 상세 4개에서 브라우저가 언어 전환 링크를 절대 주소로 변환했다. DOM 비교에서는 내부 링크의 로컬 호스트만 공개 호스트에 맞춘 다음 경로·해시와 링크 목적지를 재대조했다. 원본 응답 바이트 비교에는 변환을 적용하지 않았다. `$claude-cross-review`에 허용된 비식별 시나리오와 측정값만 전달해 집계와 범위를 교차 검토했다. 사이트 실행과 화면 판독은 직접 수행했다.

### 공개 화면 증거

아래는 배포 완료 후 다시 캡처한 화면이다. 파일명에 화면 폭·높이와 기본 배율 100%를 표시했다. 메뉴를 검증한 63·64번은 펼친 상태다. 85번은 WebKit, 86·87번은 전체 Chromium PDF 뷰어다.

|화면|관련 항목|화면 판독|
|---|---|---|
|[61 home](.memory/quality/e2e/BLOG-20261230/61_live_home-desktop-1440x900-z100.png)|H1|확인 · 한국어 소개와 전체 글·작업 로그가 보인다.|
|[62 en](.memory/quality/e2e/BLOG-20261230/62_live_en-desktop-1440x900-z100.png)|H1|확인 · 영어 제목과 영어 목록 버튼이 보인다.|
|[63 menu](.memory/quality/e2e/BLOG-20261230/63_live_menu-mobile-390x844-z100.png)|H2|확인 · 펼친 메뉴의 한국어 항목 6개를 구분할 수 있다.|
|[64 menu en](.memory/quality/e2e/BLOG-20261230/64_live_menu_en-mobile-390x844-z100.png)|H2|확인 · 펼친 메뉴의 영어 항목 6개가 두 열에 맞는다.|
|[65 focus](.memory/quality/e2e/BLOG-20261230/65_live_focus-desktop-1440x900-z100.png)|H2|확인 · 본문 첫 버튼의 진한 포커스 테두리가 보인다.|
|[66 empty](.memory/quality/e2e/BLOG-20261230/66_live_empty-mobile-390x844-z100.png)|H3|확인 · 영문 인프라 0건에서 정렬 없이 전체 글 링크가 보인다.|
|[67 sorted](.memory/quality/e2e/BLOG-20261230/67_live_sorted-desktop-1440x900-z100.png)|H3|확인 · Oldest 선택색과 Latest의 마우스 올림 색상이 다르다.|
|[68 back view](.memory/quality/e2e/BLOG-20261230/68_live_back_view-desktop-1440x900-z100.png)|H3|확인 · Day 41이 Day 40과 42 사이에서 포커스를 유지한다.|
|[69 detail](.memory/quality/e2e/BLOG-20261230/69_live_detail-desktop-1440x900-z100.png)|H4|확인 · 한국어 제목, 태그, 목차와 첨부가 보인다.|
|[70 english](.memory/quality/e2e/BLOG-20261230/70_live_english-desktop-1440x900-z100.png)|H4|확인 · 영어 제목·목차·첨부가 같은 글에 표시된다.|
|[71 recovery](.memory/quality/e2e/BLOG-20261230/71_live_recovery-mobile-390x844-z100.png)|H4|확인 · 한국어·영어로 홈과 목록에 돌아가는 네 링크가 보인다.|
|[72 anchor view](.memory/quality/e2e/BLOG-20261230/72_live_anchor_view-desktop-1440x900-z100.png)|H4|확인 · 운영체제 글의 첫 제목과 그림이 헤더 아래에 보인다.|
|[73 anchor mobile view](.memory/quality/e2e/BLOG-20261230/73_live_anchor_mobile_view-mobile-390x844-z100.png)|H4|확인 · 터치 이동 후 첫 제목과 도식이 겹치지 않는다.|
|[74 contents view](.memory/quality/e2e/BLOG-20261230/74_live_contents_view-desktop-1440x900-z100.png)|H4|확인 · 긴 목차와 첫 문단이 첫 화면에 함께 보인다.|
|[75 wide view](.memory/quality/e2e/BLOG-20261230/75_live_wide_view-desktop-1521x900-z100.png)|H4|확인 · 넓은 화면에서 고정 목차가 본문 오른쪽에 위치한다.|
|[76 headings view](.memory/quality/e2e/BLOG-20261230/76_live_headings_view-desktop-1440x900-z100.png)|H4|확인 · 컴퓨터 시스템 글의 두 제목이 목차에 있다.|
|[77 overflow view](.memory/quality/e2e/BLOG-20261230/77_live_overflow_view-mobile-320x740-z100.png)|H5|확인 · 수치 미분 표의 내용이 본문 폭 안에 표시된다. 오른쪽 열은 표 안에서 이동한다.|
|[78 overflow view](.memory/quality/e2e/BLOG-20261230/78_live_overflow_view-mobile-320x740-z100.png)|H5|확인 · C++ 표의 첫 열과 코드가 분리돼 보인다.|
|[79 overflow view](.memory/quality/e2e/BLOG-20261230/79_live_overflow_view-mobile-320x740-z100.png)|H5|확인 · Day 109 표의 세 행 이름이 읽힌다.|
|[80 overflow view](.memory/quality/e2e/BLOG-20261230/80_live_overflow_view-mobile-320x740-z100.png)|H5|확인 · Attention 표가 본문 밖으로 밀려나지 않는다.|
|[81 asset](.memory/quality/e2e/BLOG-20261230/81_live_asset-mobile-390x844-z100.png)|H5|확인 · 그림·캡션·PDF와 음원 컨트롤이 차례로 표시된다.|
|[82 list view](.memory/quality/e2e/BLOG-20261230/82_live_list_view-mobile-390x844-z100.png)|H5|확인 · 번호와 하위 목록 기호가 분리돼 보인다.|
|[83 posts view](.memory/quality/e2e/BLOG-20261230/83_live_posts_view-mobile-390x844-z100.png)|H3|확인 · 전체 165건 목록에서 제목과 태그가 구분된다.|
|[84 tag view](.memory/quality/e2e/BLOG-20261230/84_live_tag_view-mobile-390x844-z100.png)|H3|확인 · 태그 제목과 일치하는 글 한 건이 표시된다.|
|[85 webkit view](.memory/quality/e2e/BLOG-20261230/85_live_webkit_view-mobile-390x844-z100.png)|H5|확인 · WebKit의 C++ 표가 본문 폭 안에 머문다.|
|[86 pdf view](.memory/quality/e2e/BLOG-20261230/86_live_pdf_view-desktop-1180x820-z100.png)|H5|확인 · 한국어 글에서 연 테스트 PDF 한 쪽이 보인다.|
|[87 pdf en view](.memory/quality/e2e/BLOG-20261230/87_live_pdf_en_view-desktop-1180x820-z100.png)|H5|확인 · 영어 글도 같은 PDF를 연다. 예문 줄간격은 원본처럼 좁다.|

---

## 배포 전 로컬 재검

> 아래는 배포 전에 실행한 로컬 QA와 최초 진단 기록이다. 최신 공개본 판정은 [공개 배포 후 재검](#공개-배포-후-재검)에 있다.

2026-12-30 KST · `master` · 수정 전 `cc8f7ff` → 로컬 작업본 · 배포 전 기록

**방문자 21건과 작성자 6건을 수정하고 H1–H6을 다시 실행했다.** 로컬 정적 빌드의 재검 기준을 충족했다. 이 시점에는 공개 블로그에 기존 동작이 남아 있었다. 외부 사이트의 접근 제한과 Firefox 기동 실패는 아래 검증 한계에 분리했다.

[수정 후 225개 경로와 입력 36건](.memory/quality/e2e/BLOG-20261230/pages-after.md) · [테스트 시나리오](.memory/quality/e2e/BLOG-20261230/test_scenario.md) · [수정 후 화면](#수정-후-화면) · [최초 진단](#최초-진단)

|점검 대상|수정 전|수정 후 실측|
|---|---|---|
|P1 · 언어·메뉴·홈|미번역 글 163개에서 404, 모바일 주제 선택 불가, 임시 문서 2개|미번역 글의 잘못된 전환 0개, 두 언어 모두 6개 메뉴, 실제 목록으로 연결|
|P2 · 읽기·탐색 10건|목차 가림 159개, 정렬 초기화 7개 목록, 일부 문서가 화면보다 최대 282px 넓음|목차 가림 0/764, 원래 목록 7개와 태그 목록 44개에서 복귀 성공, 두 엔진·두 폭에서 초과 0px|
|P3 · 표시·복구 8건|빈 상태에서 정렬 노출, 좁은 목차, 첨부 지연 시 캡션 이동 약 142px|빈 목록 5곳에서 전체 글로 이동, 긴 목차 1120px 활용, 동일 예제 캡션 이동 0px|
|작성자 A01–06|중복 경로·잘못된 날짜·공백·상대 첨부를 허용, 번역 시각과 대표 이미지 불일치|36개 격리 빌드에서 정상 5건 생성, 오류 31건 거부. 모두 기대 결과와 일치|

## 수정 결과와 재검 근거

### P1 · 주요 경로 복구

|ID|수정한 동작|다시 실행한 결과|
|---|---|---|
|F01|[발행된 번역](src/components/PostDetailView.astro)만 [언어 링크와 대체 주소](src/layouts/BlogLayout.astro)에 사용한다.|미번역 한국어 글 163개에는 전환 링크 없이 안내를 표시한다. 번역된 상세 4개를 포함해 전환 가능한 22개 경로를 Chromium에서 양방향으로 열어 모두 200을 확인했다.|
|F02|[헤더](src/components/SiteHeader.astro)에 전체와 다섯 주제를 고르는 모바일 메뉴를 넣었다.|한국어·영어 각각 데스크톱과 터치에서 모든 항목의 도착 경로를 확인했다. 980px에서 열었던 메뉴는 981px로 키우면 닫힌다. 두 엔진에서 각각 17개 폭을 검사했다.|
|F03|공개용 원본이 없어 임시 이력서와 포트폴리오를 제거했다. [홈](src/components/HomeChrome.astro)에는 전체 글과 작업 로그를 연결했다.|양쪽 홈에서 새 버튼 2개를 각각 두 번씩 선택해 동일 언어의 목록으로 이동했다. 다운로드 버튼은 0개다. 기존 파일 주소 두 개는 로컬에서 복구 화면과 HTTP 404를 반환한다. 이력서·포트폴리오 제공은 보류했다.|

### P2 · 탐색과 본문

|ID|수정한 동작|다시 실행한 결과|
|---|---|---|
|F04|[본문 제목](src/styles/global.css)에 고정 헤더 높이와 추가 여백을 적용했다.|기존 목차 해시 728개 모두 보존했다. 124개 글의 현재 목차 764개를 클릭해 대상과 헤더 하단을 비교했다. 최소 여유 23.5px, 완전·부분 가림 모두 0개다. 운영체제 글은 터치·새로고침·해시 직접 진입도 확인했다.|
|F05|[정렬](src/components/PostSortControl.astro)을 `?sort=asc`와 방문 기록에 저장한다. 복귀 시 링크와 화면상 위치를 복원한다.|두 엔진에서 각각 내용이 있는 51개 목록의 정렬·반복·새로고침·첫 글 복귀를 확인했다. 각각 80번째 글을 두 방향으로 더 검사해 총 106회 복귀했다. 동일 글·포커스·상단 좌표 오차 2px 이내를 충족했다. Chromium의 오래된 순 Day 41은 복귀 전후 스크롤이 17,288px로 같았다.|
|F06|[표·수식](src/lib/rehype-post-layout.mjs)과 코드가 각 영역 안에서 가로로 움직이도록 했다. 표의 최소 열 폭을 확보했다.|Chromium과 WebKit에서 225개 경로를 320·390px로 각각 직접 열었다. 문서 초과 폭은 900회 모두 0px다. 첫 열은 최소 96px였다. C++ map의 첫 열 설명은 두 줄로 보이고 오른쪽 열은 내부 스크롤로 볼 수 있다.|
|F07|본문 순서·비순서 목록에 번호와 기호, 중첩 여백을 지정했다.|85개 글의 494개 목록, 1,087개 항목을 검사했다. 번호 108개 목록, 첫 단계 불릿 355개, 중첩 원형 불릿 31개에서 기호와 여백을 확인했다.|
|F08|그림과 인접 문장을 대조해 비어 있던 대체 텍스트 245개를 작성했다.|53개 글의 그림 256개 모두 디코딩됐다. 빈 설명은 0개다. 계산 그림에는 주요 값이나 관계를 적었고 삽화에는 짧은 묘사를 넣었다. 실제 스크린 리더 낭독 품질은 미검증이다.|
|F09|후보 샘플링은 [관련 글](posts/ai/240303-candidate-sampling/main.mdx)로, GC 두 곳은 [CPython 설계 문서](https://github.com/python/cpython/blob/main/InternalDocs/garbage_collector.md)로 연결했다. 404 저장소는 이름만 남겼다. BERT 글의 엉뚱한 리다이렉트는 [표현 학습 관련 논문](https://arxiv.org/abs/1206.5538)으로 대체했다.|빈 목적지와 확인된 404는 0개다. 해시를 제외한 외부 목적지 70개 중 65개는 200이다. 나머지 5개는 반복 요청과 비로그인 브라우저에서 403이어서 보존했다. 대체 논문은 기존 과제 목록과 다른 자료다.|
|F10|[카드](src/components/PostCardList.astro)의 주제·글·태그를 별도 링크로 분리하고 상세에도 [태그](src/components/PostTags.astro)를 노출했다. [정적 경로](src/pages/%5B...route%5D.astro)를 추가했다.|167개 상세에서 태그를 확인했다. 태그 목록은 한국어 38개·영어 6개다. 각 목록의 글 집합, 카드 927개의 제목·요약·시각·태그를 상세와 대조했다. 한글·공백·`C++`·`DL/ML` 경로도 확인했다.|
|F11|저장소 읽기·쓰기 예외를 분리하고 언어 전환에 일반 링크를 사용한다.|`SecurityError`와 `QuotaExceededError`를 따로 주입해 접기·펼치기와 글 진입을 확인했다. 저장할 수 없는 환경에서는 다음 방문의 접힘 상태를 보장하지 않는다.|
|F12|공통 포커스 색을 `#855000`으로 바꿨다.|홈에서 건너뛰기 후 첫 버튼의 테두리 3px, 배경 `#f5f3ef` 대비 약 6.03 대 1을 확인했다. 수정 전 약 1.97 대 1이었다.|
|F13|[본문 제목 수준](src/lib/rehype-post-layout.mjs)을 글 제목 아래로 정리했다. 카드 제목도 h2로 조정했다.|225개 페이지에서 h1이 각각 하나다. 본문 h1은 373개에서 0개로 줄었다. 본문 제목의 가장 작은 글자 크기는 데스크톱 18.4px, 두께는 750이다.|

### P3 · 상태 표시와 오류 복구

|ID|수정 후 동작|다시 실행한 결과|
|---|---|---|
|F14|[빈 주제 목록](src/components/PostMenuView.astro)에서 정렬과 작성자 안내를 없앴다.|프론트 양 언어와 영어 백엔드·인프라·AI 총 5곳에서 해당 언어 전체 글로 이동했다.|
|F15|선택 버튼은 진한 녹색, 마우스를 올린 미선택 버튼은 옅은 배경을 사용한다.|영문 로그 목록에서 두 버튼의 계산된 배경·글자색과 `aria-pressed`를 대조했다. 선택값은 하나였다.|
|F16|목차 대상 제목을 먼저 고르고 직접 작성한 h2를 MDX 제목으로 변경했다.|빈 목차는 0개다. 컴퓨터 시스템과 소프트웨어 시스템에서 각각 2개, Python·JVM 글에서 15개 링크가 생성됐다.|
|F17|1520px 이하에서 목차를 본문 너비로 배치하고 높이를 제한했다.|Attention 글의 1440×900 화면에서 목차 너비 257→1120px, 본문 시작 y=1221→749px로 바뀌었다. 1521px에서는 스크롤 후 오른쪽 목차 상단이 96px에 유지됐다.|
|F18|`ResizeObserver`로 헤더의 실제 높이를 추적한다.|일반 모션에서 열림 72 → 접힘 56 → 새로고침 56 → 새 탭 56 → 펼침 72px로 CSS 변수와 실측값이 일치했다.|
|F19|본문 이미지에 너비와 높이를 지정했다.|그림 256개에 크기 정보가 있다. 첨부 예제의 응답을 보류했다가 허용해도 같은 스크롤 위치에서 캡션 상단이 전후 502.19px로 같았다. 사이트 전체 CLS 측정은 아니다.|
|F20|추천 시스템 글의 화살표와 C++·오디오·Day 99의 강조 표현을 바로잡았다.|코드와 수식을 제외한 렌더링 본문에서 대상 원시 표기가 남지 않았다. MyBatis 예제는 XML로 지정해 구문 강조 경고도 제거했다.|
|F21|[정적 404 화면](src/pages/404.astro)에 한국어·영어 홈과 전체 글을 연결했다.|미번역 주소, 없는 임의 주소, 제거된 문서 두 곳이 모두 404를 유지했다. 각 화면의 4개 복구 링크, 총 16회 모두 200이었다.|

### 작성자 · 입력과 공개 산출물

[입력 검증](src/content.config.ts) · [게시 조건 및 정렬](src/lib/posts.ts) · [첨부 처리](src/lib/rehype-post-assets.mjs) · [작성 규칙](README.md#작성자-qa-기준) · [격리 회귀 검사](qa/author.py)

|ID|반영 내용과 확인 결과|
|---|---|
|A01|폴더 밖 단일 MDX와 같은 공개 주소를 만드는 중복 입력 모두 ID 생성 전에 거부했다.|
|A02|초와 `+09:00`을 포함한 실제 날짜만 허용한다. 날짜만 입력, 초 누락, UTC, 2월 30일은 거부했다. 정상 윤일은 생성됐다.|
|A03|공백만 있는 제목·요약·개별 태그와 비어 있는 공개 본문을 거부했다. 태그 생략 또는 빈 배열은 허용한다.|
|A04|표시값과 기계 판독 시각, 정렬을 해당 언어의 날짜로 통일했다. 영어 최신 순 17시 → 11시, 오래된 순 11시 → 17시를 두 엔진에서 확인했다. 단건과 동률도 양방향 정렬 후 원복했다.|
|A05|글 폴더의 이미지·오디오·파일을 직접 상대 경로로 참조하는 입력을 거부했다. 정상 import, Markdown 이미지와 코드 블록 예시는 빌드했다. 파일 또는 인라인 데이터 참조도 대조했다.|
|A06|대표 이미지와 설명이 있으면 상세에 표시한다. 양쪽 브라우저에서 합성 대표 이미지와 본문 그림을 디코딩했다. 설명 누락·공백 및 존재하지 않는 파일은 거부했다.|

원래 18조합 중 글 없음·전체 초안 2건이 생성되고 오류를 포함한 16건은 거부됐다. 추가 18조합에서는 정상 묶음·윤일·코드 예시 3건 생성, 오류 15건 거부였다. 별도 `check` 6건은 성공 3건·거부 3건이다. **상대 첨부·폴더 날짜 불일치·원문 없는 번역은 `check`만으로 걸러지지 않고 `build`에서 차단된다.**

## 공통 회귀와 검증 한계

- **범위** — [경로별 결과](.memory/quality/e2e/BLOG-20261230/pages-after.md)는 홈 2개, 전체·주제 목록 12개, 한국어 165개·영어 2개 상세, 태그 목록 44개로 구성했다. 기존 181개 주소가 모두 유지됐다. 일반 페이지 225개에 별도 `404.html`을 더해 226개를 생성했다. Chromium 1440×900에서 내부 링크 9,707개와 그중 해시 989개를 대조했다. 존재하지 않는 목적지, 중복 ID, 대표 주소 또는 대체 언어 경로 불일치는 없었다. 두 홈에도 대표 주소를 추가했다.
- **탐색** — 주제·태그 목록에서 카드와 다른 태그로 재진입했다. 기존 12개와 추가 44개 목록 모두 두 엔진에서 확인했다. 빈 목록의 전체 글 이동 10회는 106회 복귀와 별도다. 현재 번역된 두 글의 목차 11개를 각 엔진에서 한국어 → 영어 → 한국어로 이동해 해당 절에 도착했다. 두 언어의 목차 수와 단계가 같으면 순서로 대응시키므로 향후 번역에서 절 순서를 바꿀 때는 다시 확인해야 한다.
- **키보드·동작** — 홈·목록·상세 건너뛰기, 메뉴 열기·Escape 복귀, 로고, 헤더, 모션 감소, 일반 영역·버튼 클릭 효과, 저장소 예외를 검사했다. 이 macOS WebKit 환경은 일반 Tab이 링크를 건너뛰었다. Option+Tab으로 메뉴와 뒤로 복귀한 카드의 다음 링크에 도달했다. Chromium은 Tab으로 도달했다. JavaScript를 끄면 정렬·헤더 접기 버튼은 숨고 메뉴·언어 링크·상세 진입은 동작한다. 사이트 전체 접근성 인증이나 실제 기기 검사는 수행하지 않았다.
- **본문·첨부** — 표 11개, 수식 133개, 코드 블록 240개를 확인하고 넘치는 영역은 내부 스크롤 끝까지 움직였다. 접기 영역 4개를 터치로 열고 Enter로 닫았다. 양 언어의 PDF가 새 탭으로 열리고 200, `application/pdf`, 6,956B 및 PDF 서명을 반환했다. 간소화된 Chromium과 WebKit에서는 새 탭의 문서 표시를 확인할 수 없어 전체 Chromium 148에서 양쪽 모두 실제 PDF 주소·뷰어·한 페이지 표시까지 확인했다. 샘플 PDF 원본의 반복 예문은 줄간격이 좁다. 파일 내용은 변경하지 않았다. 1.2초 WAV는 음소거 상태로 언어별 두 번의 재생 시간 증가를 확인했다. 그림·음원·PDF 응답을 404로 바꿨다가 복원하고 재진입했을 때 다시 로드됐다.
- **배포 전 관찰** — [공개 블로그](https://gsgh3016.github.io/)의 기존 HTML 181개는 GET 200이지만 수정본과 바이트가 다르다. 모바일에서 주제 링크 0개, 첫 목차 제목 가림, 미번역 전환 404와 기본 오류 화면, 임시 문서 두 개의 200을 재확인했다. 기존 정상 번역과 음원, 프로필 200, 슬래시 생략 301도 확인했다. 이후 새 태그 경로와 사용자 정의 404는 위 공개 배포 검사에서 확인했다.
- **제한** — ACM·Tistory·Software Engineering Stack Exchange·Stack Overflow·WikiDocs 각 1개 참조는 403으로 내용 확인이 불가능했다. 나머지 외부 주소도 응답 성공만으로 내용 전체의 일치를 보증하지 않는다. Firefox는 18초·30초 기동과 별도 임시 프로필 40초 기동에서 모두 시간 초과됐다. 실제 휴대폰·스크린 리더·원격 CI·배포 후 동작은 미검증이다.

## 검증 방법

Node.js 25.5.0, npm 11.8.0, Astro 6.3.1, Playwright 1.60.0, Chromium 148.0.7778.96, WebKit 26.4에서 실행했다. 저장소의 Node 22 배포 워크플로는 실행하지 않았다. 최종 `check` 15파일의 오류·경고·힌트는 모두 0건이다. `build`와 `git diff --check`는 종료 코드 0이었다.

```sh
npm run check && npm run build && git diff --check
python3 qa/author.py
npm run preview -- --host 127.0.0.1 --port 43891
```

마지막 명령으로 서버를 열고 [시나리오](.memory/quality/e2e/BLOG-20261230/test_scenario.md)의 H1–H5를 [경로표](.memory/quality/e2e/BLOG-20261230/pages-after.md)와 대조한다. 예를 들어 `http://127.0.0.1:43891/posts/?sort=asc`에서 80번째 글에 들어갔다가 뒤로 이동해 같은 카드와 포커스를 확인한다. 자동화에 사용한 브라우저 스크립트는 임시 작업 폴더에서 실행했다. 저장소에 남긴 `qa/author.py`는 H6 입력 회귀 검사다.

- **재실행 내역** — 중간 빌드와 겹친 요청, 동일 해시 재진입의 응답 생략, 방문 기록 갱신과 문서 요청 혼동, 표 셀 선택자 오류가 있었다. 완성된 빌드에서 새 문서 진입·실제 탐색 응답·복수 셀을 사용해 해당 시나리오를 전부 다시 실행했다. 이 중단은 통과 건수에 포함하지 않았다.
- **교차 검토** — `$claude-cross-review`에 허용된 비식별 시나리오와 측정 요약만 전달했다. 복귀 횟수와 빈 목록 수를 분리하고, WebKit 일반 Tab과 보조키 결과를 병기했다. PDF 새 탭 응답과 실제 뷰어 표시도 나눠 확인했다. 브라우저 실행·원문·화면 대조는 로컬에서 수행했다.
- **식별 정보** — `package-lock.json` SHA-256 앞 16자 `7ec27045d4df6ae8`. 검사한 `dist`의 각 파일을 경로순으로 정렬하고 `상대경로 + 공백 + 파일 SHA-256 + LF`를 이어 붙인 값의 SHA-256은 `04a6f2b1471dcfa8f357e82d38dffe3a6adc8e5a60abe4eaf4b9a4806ec3883b`다. 상대경로는 `dist/`부터 시작한다.

## 수정 후 화면

수정 전 01–23번은 [기존 화면 증거](#화면-증거)에 남겼다. 아래 26개는 수정 후 캡처다. 55번은 WebKit, 56번은 전체 Chromium PDF 뷰어다.

|화면|관련 검사|화면 확인 결과|
|---|---|---|
|[31 home](.memory/quality/e2e/BLOG-20261230/31_home-desktop-1440x900-z100.png)|H1|한국어 소개와 전체 글·작업 로그 버튼을 확인했다.|
|[32 en](.memory/quality/e2e/BLOG-20261230/32_en-desktop-1440x900-z100.png)|H1|영어 소개와 영어 목록 버튼을 확인했다.|
|[33 menu](.memory/quality/e2e/BLOG-20261230/33_menu-mobile-390x844-z100.png)|F02|터치 메뉴에 전체와 한국어 주제 5개가 보인다.|
|[34 menu en](.memory/quality/e2e/BLOG-20261230/34_menu_en-mobile-390x844-z100.png)|F02|영어 메뉴 6개가 두 열로 표시된다.|
|[35 focus](.memory/quality/e2e/BLOG-20261230/35_focus-desktop-1440x900-z100.png)|F12|첫 행동 버튼의 진한 테두리가 배경과 구분된다.|
|[36 empty](.memory/quality/e2e/BLOG-20261230/36_empty-mobile-390x844-z100.png)|F14|영어 인프라 0건에서 전체 글 링크가 보이고 정렬은 없다.|
|[37 sorted](.memory/quality/e2e/BLOG-20261230/37_sorted-desktop-1440x900-z100.png)|F15|Oldest 선택과 Latest 마우스 올림이 구분된다.|
|[38 back view](.memory/quality/e2e/BLOG-20261230/38_back_view-desktop-1440x900-z100.png)|F05|뒤로 돌아와 Day 40과 Day 42 사이의 Day 41에 포커스가 보인다.|
|[39 detail](.memory/quality/e2e/BLOG-20261230/39_detail-desktop-1440x900-z100.png)|F10|한국어 상세에 태그·목차·첨부가 표시된다.|
|[40 english](.memory/quality/e2e/BLOG-20261230/40_english-desktop-1440x900-z100.png)|F01|같은 글의 영어 제목·목차·첨부가 표시된다.|
|[41 recovery](.memory/quality/e2e/BLOG-20261230/41_recovery-mobile-390x844-z100.png)|F21|404 상태에서 한국어·영어 복구 버튼 4개를 읽을 수 있다.|
|[42 anchor view](.memory/quality/e2e/BLOG-20261230/42_anchor_view-desktop-1440x900-z100.png)|F04|운영체제 글의 첫 절 제목이 헤더 아래에 보인다.|
|[43 anchor mobile view](.memory/quality/e2e/BLOG-20261230/43_anchor_mobile_view-mobile-390x844-z100.png)|F04|모바일에서도 첫 절과 그림이 헤더 아래에 보인다.|
|[44 contents view](.memory/quality/e2e/BLOG-20261230/44_contents_view-desktop-1440x900-z100.png)|F17|긴 목차 아래 첫 문단이 1440px 첫 화면에 들어온다.|
|[45 wide view](.memory/quality/e2e/BLOG-20261230/45_wide_view-desktop-1521x900-z100.png)|F17|1521px에서 오른쪽 목차와 본문이 분리된다.|
|[46 headings view](.memory/quality/e2e/BLOG-20261230/46_headings_view-desktop-1440x900-z100.png)|F16|컴퓨터 시스템의 기존 h4 두 개가 목차 링크로 보인다.|
|[47 overflow view](.memory/quality/e2e/BLOG-20261230/47_overflow_view-mobile-320x740-z100.png)|F06|수치 미분 표는 본문 폭 안에 머문다. 나머지 열은 표 안에서 이동한다.|
|[48 overflow view](.memory/quality/e2e/BLOG-20261230/48_overflow_view-mobile-320x740-z100.png)|F06|C++ 표 첫 열이 두 줄로 표시되고 코드 영역이 화면 안에 있다.|
|[49 overflow view](.memory/quality/e2e/BLOG-20261230/49_overflow_view-mobile-320x740-z100.png)|F06|Day 109 표의 난이도·구조 정확도·작동 방식 행을 구분할 수 있다.|
|[50 overflow view](.memory/quality/e2e/BLOG-20261230/50_overflow_view-mobile-320x740-z100.png)|F06|Attention 표와 앞뒤 본문이 문서 폭을 늘리지 않는다.|
|[51 asset](.memory/quality/e2e/BLOG-20261230/51_asset-mobile-390x844-z100.png)|F19|작은 화면에서 첨부 그림·캡션·PDF 링크·재생 컨트롤이 이어진다.|
|[52 list view](.memory/quality/e2e/BLOG-20261230/52_list_view-mobile-390x844-z100.png)|F07|번호와 하위 목록의 기호·들여쓰기가 구별된다.|
|[53 posts view](.memory/quality/e2e/BLOG-20261230/53_posts_view-mobile-390x844-z100.png)|F10|전체 글 165개에서 주제·제목·태그가 별도 링크로 보인다.|
|[54 tag view](.memory/quality/e2e/BLOG-20261230/54_tag_view-mobile-390x844-z100.png)|F10|태그별 제목·건수와 일치하는 글 한 건이 보인다.|
|[55 webkit view](.memory/quality/e2e/BLOG-20261230/55_webkit_view-mobile-390x844-z100.png)|F06|WebKit에서 C++ 표가 문서 오른쪽 경계를 늘리지 않는다.|
|[56 pdf view](.memory/quality/e2e/BLOG-20261230/56_pdf_view-desktop-1180x820-z100.png)|H5|전체 Chromium의 새 탭에 한 페이지짜리 첨부 테스트 문서가 표시된다. 반복 예문은 줄간격이 좁다.|

---

## 최초 진단

> 아래는 수정 전 기록이다. 재현 절차와 우선순위를 보존했다. 소스 링크는 당시 커밋을 가리키며 현재 상태는 이 문서 앞부분을 따른다.

2026-12-30 KST · [공개 블로그](https://gsgh3016.github.io/) · `master` · `cc8f7ff888f8453d084b7f5b50d6786bf7169699`

[181개 페이지별 결과](.memory/quality/e2e/BLOG-20261230/pages.md) · [시나리오와 판정 기준](.memory/quality/e2e/BLOG-20261230/test_scenario.md) · [화면 증거](#화면-증거)

**먼저 고칠 곳은 언어 전환, 모바일 주제 탐색, 홈의 문서 다운로드다.** 한국어 글 165개 중 163개에서 언어를 바꾸면 404가 뜬다. 작은 화면에서는 개별 주제 목록을 열 수 없고, 이력서와 포트폴리오 버튼은 임시 문서를 내려준다.

공개 HTML 181개가 모두 200을 반환했고 로컬 빌드와 본문 바이트가 같았다. 이 빌드에서 브라우저 전수 검사를 수행하고, 공개 사이트에서도 모바일 메뉴·정렬·목차·미번역 404·정상 번역과 첨부를 표본 재현했다. 제품 코드, 글, 배포 설정은 변경하지 않았다.

|구분|건수|판정 기준|
|---|---:|---|
|P1 우선 수정|3|주요 목적지에 도달하지 못하거나 약속한 자료를 받지 못함|
|P2 이용 불편|10|글 탐색·읽기·접근성에 반복적인 지장. 특정 조건에서만 발생하는 경우를 포함|
|P3 개선|8|표시, 안내, 레이아웃 또는 복구 동선이 불명확함|
|작성자 경계 사례|6|격리된 합성 글에서만 확인. 위 21건과 분리|

같은 원인으로 여러 페이지에서 발생한 현상은 한 건으로 묶었다. 우선순위는 방문자가 하려던 일을 끝낼 수 있는지에 따라 부여했다. 화면 표본과 전체 측정을 구분하며, P3에는 요구가 확정되지 않은 사용성 제안도 들어 있다.

## P1 · 우선 수정

### F01 · 한국어 상세에서 언어를 바꾸면 대부분 404로 이동한다

- **재현** — [운영체제 글](https://gsgh3016.github.io/posts/infra/240326-operating-system-basics/)에서 헤더의 `KO`를 누른다. [영문 주소](https://gsgh3016.github.io/en/posts/infra/240326-operating-system-basics/)에서 404가 뜬다. 뒤로 가면 한국어 글로 복귀한다. [로컬 화면 08](.memory/quality/e2e/BLOG-20261230/08_missing-desktop-1440x900-z100.png)
- **범위** — 로컬의 181개 언어 버튼을 전부 눌렀다. 홈 2개, 목록 12개, 번역이 있는 상세 4개는 정상이다. 나머지 한국어 상세 163개는 없는 영문 주소로 이동하고 `hreflang="en"`도 같은 주소를 노출한다. 한국어 글 기준 실패율은 **98.8%**다. 공개 사이트에서도 표본 1건을 직접 눌러 [같은 404](.memory/quality/e2e/BLOG-20261230/22_live404-mobile-390x844-z100.png)를 확인했다.
- **근거** — [글 공개 조건](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/lib/posts.ts#L309-L321)은 공개 번역이 있는 글만 생성한다. [언어 경로 계산](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/i18n/index.ts#L60-L75)은 경로에 언어 접두사만 붙인다. [대체 언어 메타](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/layouts/BlogLayout.astro#L33-L47)와 [버튼](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/SiteHeader.astro#L167-L190)이 이 값을 함께 사용한다.
- **조치·재검증** — 동일 글의 실제 공개 언어만 메타와 버튼에 제공한다. 미번역 글에서는 현재 글을 유지하고 번역 준비 상태나 영어 목록 링크를 보여준다. 다시 181개에서 언어 전환과 메타 목적지의 404가 0건인지 확인한다.

### F02 · 모바일 메뉴로 카테고리를 선택할 수 없다

- **재현** — [홈](https://gsgh3016.github.io/)을 390px에서 열고 우측 두 줄 아이콘을 탭한다. 메뉴가 곧바로 [전체 글](https://gsgh3016.github.io/posts/)을 연다. 카드의 주제와 태그를 눌러도 해당 글로 이동한다. [홈 02](.memory/quality/e2e/BLOG-20261230/02_mobile-mobile-390x844-z100.png) · [목록 13](.memory/quality/e2e/BLOG-20261230/13_posts_view-mobile-390x844-z100.png)
- **범위** — 두 언어 모두 980px 이하에서 카테고리 내비게이션이 사라지고 981px부터 보인다. Chromium에서 320·390px로 각각 181개 페이지를 직접 열었을 때 화면에 노출되는 주제 목록 링크는 0개였다. 주제 URL로 직접 진입하면 정상이다.
- **근거·조치** — [작은 화면 CSS](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L944-L949)가 내비게이션을 숨긴다. [메뉴 아이콘](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/SiteHeader.astro#L62-L73)은 전체 목록 링크다. 이 위치에 다섯 주제와 전체를 선택할 수 있는 메뉴를 제공하고, 980/981px 양쪽에서 터치·키보드로 원하는 목록을 열고 닫을 수 있는지 확인한다.

### F03 · 이력서와 포트폴리오 대신 임시 파일을 받는다

- **재현** — 양 언어 홈에서 이력서와 포트폴리오를 저장한 뒤 텍스트 편집기로 연다. [이력서](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/public/downloads/resume.md#L3-L5)는 240B, [포트폴리오](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/public/downloads/portfolio.md#L3-L5)는 280B다. 두 파일 모두 임시 자료이며 나중에 교체하라는 안내가 있다.
- **근거·조치** — 다운로드 6회에서 저장 이름과 원본 바이트가 일치했다. 공개 파일도 같은 내용이다. 공개 승인된 자료로 교체하거나 준비할 때까지 버튼을 숨긴다. 한국어·영어 각각에서 파일을 열어 실제 경력·프로젝트 내용까지 확인한다.

## P2 · 탐색과 읽기

|ID|재현 방법과 관찰|영향·근거와 수정 후 확인|
|---|---|---|
|F04|[운영체제 글](https://gsgh3016.github.io/posts/infra/240326-operating-system-basics/) 첫 목차를 누르면 제목이 화면 상단 0–26px에 놓여 72px 헤더에 가린다. 새로고침과 모바일 터치에서도 재현했다. [09 화면](.memory/quality/e2e/BLOG-20261230/09_anchor_view-desktop-1440x900-z100.png)|목차 728개 중 **61개 글, 159개 제목**이 가려졌다. 완전 156개, 일부 3개다. 대상 ID는 모두 있었다. [h2·h3에만 있는 여백](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L775-L789)을 모든 목차 대상에 적용하고 각 제목 상단이 헤더 아래인지 확인한다.|
|F05|[전체](https://gsgh3016.github.io/posts/) → 오래된 순 → 80번째 글 → 뒤로. Day 41을 열었는데 같은 순번은 Day 48로 바뀐다. 최신 순에서 시작한 대조군은 Day 48을 유지했다.|내용이 있는 7개 목록 모두 Chromium에서 최신 순으로 초기화됐다. WebKit 전체 목록에서도 재현했다. 키보드 복귀 후 다음 Tab은 건너뛰기 링크로 돌아간다. [DOM만 재배치하는 정렬](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostSortControl.astro#L24-L54)을 URL 또는 방문 기록에 보존하고 카드 ID와 포커스까지 복구한다.|
|F06|320px에서 [수치 미분](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/230403-dezero-numerical-differentiation/main.mdx#L131), [Day 109](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/logs/250129-boostcamp-day-109/main.mdx#L23), [C++ map](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/230329-cpp-stl-map/main.mdx#L33)의 표가 본문 폭을 벗어난다. [17 화면](.memory/quality/e2e/BLOG-20261230/17_overflow_view-mobile-320x740-z100.png)|Chromium의 문서 폭이 각각 40·20·6px 초과한다. WebKit은 표 안의 수식이 오른쪽으로 뻗어 390px에서도 C++ map 문서가 628px까지 늘어난다. 아래 실측표 참조. 표·긴 수식을 각각 내부 스크롤로 제한하고 문서 자체의 가로 이동이 0인지 확인한다.|
|F07|[RoBERTa 원문](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/241029-roberta-paper-review/main.mdx#L24-L44)의 번호와 다단계 목록이 [12 화면](.memory/quality/e2e/BLOG-20261230/12_list_view-mobile-390x844-z100.png)에서는 문단처럼 이어진다. 표본 목록 11개의 왼쪽 시작점이 모두 32px이다.|85개 글의 본문 목록 항목 1,087개에 영향이 있다. 계산 스타일은 `list-style-type: none`, 들여쓰기 0이다. [본문 스타일](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L791-L813)에 순서·비순서 목록의 기호와 중첩 여백을 복원하고 카드·목차에는 적용하지 않는다.|
|F08|[부스팅 글](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/240325-boosting-models/main.mdx#L72-L81)의 손실 계산, 가중치 갱신, 결과 그림이 모두 `alt=""`이다. 그림을 빼면 계산값과 결과 일부를 알 수 없다.|본문 그림 256개 중 51개 글의 245개가 빈 alt다. 정보성 그림 3개는 원본과 주변 문장을 대조했다. 나머지는 장식 여부를 분류한 뒤 수식·도표의 핵심값을 대체 텍스트나 인접 본문으로 제공한다.|
|F09|[추천 시스템 글](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/240715-youtube-recommender-paper-review/main.mdx#L70)의 `candidate sampling`을 누르면 같은 글을 다시 연다. 외부 참조도 두 주소가 재시도 후 404였다.|빈 목적지 1곳과 아래 외부 참조 표의 링크를 수정한다. 링크가 가리키는 자료를 비로그인 상태에서 직접 열어 제목과 내용을 확인한다.|
|F10|전체 목록에서 첫 카드의 태그를 누르면 해당 글이 열린다. 상세 상단에는 날짜만 있고 태그와 같은 태그의 글로 가는 경로가 없다.|[작성자 QA 기준](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/README.md#L85)의 목록·상세·태그 탐색 일관성이 충족되지 않는다. [카드](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostCardList.astro#L41-L55)에는 태그가 있지만 [상세](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostDetailView.astro#L39-L46) 167개에 태그 표시가 없다. 상세 태그를 복원하고 주제·태그를 클릭할 때의 목적지를 명확히 한다.|
|F11|**예외 주입**으로 브라우저 저장소 읽기 시 `SecurityError`를 발생시키면 접기와 언어 전환 모두 작동하지 않는다. 쓰기 시 `QuotaExceededError`를 발생시키면 언어 전환이 멈춘다.|[저장소 접근](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/SiteHeader.astro#L146-L189)이 이벤트 등록과 페이지 이동보다 먼저 실행된다. 읽기 실패 시 기본값으로 시작하고 저장 실패와 무관하게 이동하게 한다. 동일 조건에서 목록 정렬과 상세 열기는 동작했다. 실제 사용자 발생률은 미확인이다.|
|F12|홈에서 Tab과 Enter를 눌러 본문으로 이동한 뒤 다시 Tab으로 첫 문서 버튼에 초점을 둔다. 포커스 테두리 `#d8a922`와 기본 배경 `#f5f3ef`의 대비가 약 **1.97 대 1**이다.|[설계 기준](DESIGN.md#L118-L132)의 비텍스트 대비 3 대 1에 미달한다. [포커스 색상](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L55-L58)을 조정하고 버튼 바깥의 실제 인접 배경에서 다시 측정한다. 사이트 전체의 접근성 등급 판정은 하지 않았다.|
|F13|[수치 미분 글](https://gsgh3016.github.io/posts/ai/230403-dezero-numerical-differentiation/)에서 본문 1단계 제목이 일반 문단보다 작게 보인다. h1은 16px·400, 본문 문단은 17px이고 h4도 16px다.|상세 제목 외에 114개 글에 h1 373개가 더 있다. h4는 6개 글에 35개다. [본문 제목 규칙](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L775-L797)을 일관되게 정의하고, 원문 제목 수준을 정리할 때 기존 해시 링크와 목차를 보존한다.|

### 작은 화면에서 문서 전체가 가로로 움직이는 거리

단위는 CSS px다. 아래 값은 문서 폭에서 화면 폭을 뺀 값이다. WebKit은 네 글을 각 폭으로 다시 열어 실제 가로 스크롤 이동량까지 대조했다.

|글|Chromium 390|Chromium 320|WebKit 390|WebKit 320|
|---|---:|---:|---:|---:|
|수치 미분|0|40|0|34|
|Attention Is All You Need|0|0|0|59|
|C++ map|0|6|238|282|
|Day 109|0|20|0|20|

Chromium 창을 줄인 직후에는 일부 목록도 넘쳤지만 같은 폭에서 다시 열고 렌더링을 기다리면 사라졌다. 위 표에서는 제외했다. C++ map의 WebKit 390px 화면에서는 표 안 MathML의 오른쪽 끝이 628px이고 문서도 238px 이동했다. 긴 코드 블록은 검사한 13개 모두 자체 가로 스크롤이 동작했다.

### 참조 링크 확인 결과

|관찰|글과 위치|처리|
|---|---|---|
|빈 주소 1개|[추천 시스템 70행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/240715-youtube-recommender-paper-review/main.mdx#L70)|실제 참조 주소를 넣거나 링크 표시를 제거한다.|
|두 번 모두 404|[키워드 보고서 16행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/230925-keyword-report-generation/main.mdx#L16)의 GitHub 저장소|저장소 공개 여부와 변경된 경로를 확인한다. 삭제 여부는 미확인이다.|
|두 번 모두 404|[GC 개요 144행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/231009-garbage-collection-overview/main.mdx#L144)와 [Python·JVM 20행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/240105-gc-python-and-jvm/main.mdx#L20)이 같은 Python 개발자 가이드를 참조한다.|참조한 장의 현재 주소를 확인해 두 곳을 함께 수정한다.|
|리다이렉트 후 200|[BERT 글 74행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/241217-bert-paper-review/main.mdx#L74)의 Papers with Code 과제 주소가 Hugging Face 인기 논문 목록으로 이동한다.|원래 과제의 직접 링크로 쓰기 적절한지 확인한다.|
|두 번 모두 403|ACM, Tistory, Software Engineering Stack Exchange, Stack Overflow, WikiDocs 각 1개 주소|자동 요청 제한 가능성이 있어 깨진 링크로 집계하지 않았다.|

본문과 헤더의 외부 링크 72종에서 해시를 제외한 71개 목적지를 비로그인 GET으로 조회했다. 최종 상태는 200이 64개, 403이 5개, 404가 2개였다. 외부 사이트의 본문 일치, 해시 위치, 영상 재생은 전수 확인하지 않았다.

## P3 · 표시와 복구

|ID|재현과 영향|수정 방향과 확인 기준|
|---|---|---|
|F14|[영문 인프라](https://gsgh3016.github.io/en/posts/infra/) 등 0건 목록 5곳에서 정렬 버튼이 활성화되어 있다. 오래된 순을 눌러도 선택값은 최신 순이다. 방문자에게 글을 추가할 폴더 형식도 노출한다.|[빈 상태](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostMenuView.astro#L39-L57)에서는 정렬을 숨기고, 같은 언어의 전체 글이나 다른 주제로 이동할 수 있게 한다. [05 화면](.memory/quality/e2e/BLOG-20261230/05_empty-mobile-390x844-z100.png)|
|F15|[영문 로그](https://gsgh3016.github.io/en/posts/logs/)에서 Latest가 선택된 채 Oldest 위에 마우스를 올리면 두 버튼의 배경·테두리·글자색이 완전히 같다. [21 화면](.memory/quality/e2e/BLOG-20261230/21_hover-desktop-1440x900-z100.png)|[hover와 선택 상태의 공통 스타일](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L566-L571)을 나누고 선택 표시가 항상 하나만 보이게 한다.|
|F16|[컴퓨터 시스템](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/infra/230327-computer-systems/main.mdx#L32)과 [소프트웨어 시스템](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/infra/230327-software-systems/main.mdx#L48)에는 h4만 있어 ‘목차’만 보인다. [11 화면](.memory/quality/e2e/BLOG-20261230/11_emptytoc_view-desktop-1440x900-z100.png). 별도로 [직접 작성한 h2](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/240105-gc-python-and-jvm/main.mdx#L37) 한 곳에는 ID와 목차 항목이 없다.|[제목 필터](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostDetailView.astro#L50-L62)를 먼저 적용해 결과가 비면 영역을 숨긴다. 목차에 들어가야 할 제목은 MDX 헤딩으로 통일한다.|
|F17|1440×900에서 [Attention 글](https://gsgh3016.github.io/posts/ai/241217-attention-is-all-you-need/)의 목차 30개가 본문 위 오른쪽 257px에 몰린다. 왼쪽이 비고 본문은 y=1,221px부터 시작한다. [20 화면](.memory/quality/e2e/BLOG-20261230/20_longtoc_view-desktop-1440x900-z100.png)|[1520px 이하 레이아웃](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L920-L942)에서 목차가 가용 폭을 쓰도록 정렬과 폭을 조정한다. 긴 목차는 접기나 다단 배치로 첫 문단까지의 거리를 줄인다.|
|F18|모션 기본값으로 헤더를 접고 전환이 끝난 뒤 높이는 56px, CSS 변수는 72px였다. 펼치면 실제 72px, 변수 56px로 뒤집힌다.|[상태 변경 직후 한 번 측정](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/SiteHeader.astro#L123-L164)해 전환 전 값이 남는다. 높이 변경을 관찰하고 완료 후 CSS 값과 실측값이 일치하는지 확인한다. F04의 h1 여백 누락과 구분한다.|
|F19|[첨부 예제](https://gsgh3016.github.io/posts/logs/260510-long-post-asset-test/)의 그림 응답을 보류했다가 허용하면 스크롤 위치가 같은데 캡션이 y=431px에서 573px로 약 142px 밀린다.|본문 이미지 256개 모두 HTML 크기 속성이 없고 [CSS 높이](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/styles/global.css#L825-L832)는 자동이다. 크기 또는 종횡비를 미리 예약한다. 측정한 0.053은 한 번의 레이아웃 이동 점수이며 사이트 전체 CLS는 미측정이다.|
|F20|[추천 시스템 34행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/ai/240715-youtube-recommender-paper-review/main.mdx#L34)의 `&rarr사용자`와 [C++ 127행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/230412-cpp-class-interface-part-2/main.mdx#L127), [오디오 21행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/backend/240908-audio-dsp-sample-to-chain/main.mdx#L21), [Day 99 20행](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/logs/250113-boostcamp-day-99/main.mdx#L20)의 강조용 별표가 일반 텍스트로 남는다.|화살표 표기와 강조 경계를 수정한 뒤 코드 블록을 제외한 실제 본문에서 원시 표기가 사라지는지 확인한다.|
|F21|없는 글 주소를 열면 기본 GitHub Pages 404로 이동한다. 현재 언어의 글 목록이나 유사 글로 돌아갈 블로그 내비게이션은 없다.|[배포 기준](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/README.md#L96)에서 404 상태 자체는 정상이다. 복구 동선을 개선하려면 정적 404 화면에 한국어·영어 목록 링크를 제시하고 없는 주소의 HTTP 404는 유지한다.|

## 작성자 QA · 격리된 입력에서 확인한 6개 사례

현재 글에서 발생한 결함 수와 분리했다. 프로젝트와 같은 소스·설정·의존성을 임시 디렉터리로 복제하고 `posts/ai/`에 합성 MDX를 넣어 18개 조합을 빌드했다. 빌드 6건은 성공했고 12건은 입력 오류로 거부됐다. 별도 `check` 6건 중 5건이 성공했다. 날짜와 폴더 불일치, 원문 없는 번역은 `check`를 통과하고 `build`에서 차단됐다.

|ID·우선도|입력과 결과|예방·재검증|
|---|---|---|
|A01 높음|[원본 규칙](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/README.md#L76-L78)과 달리 `260101-qa.mdx` 한 개만 둬도 게시된다. 같은 메뉴에 `260101-qa/main.mdx`까지 추가하면 `Duplicate id` 경고 후 빌드는 성공하고 두 글 중 폴더 글 하나만 남았다.|[ID 생성 전](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/content.config.ts#L12-L20) 원본 경로와 충돌을 검사한다. 두 입력이 같은 공개 주소로 합쳐지면 실패해야 한다.|
|A02 높음|[날짜 규칙](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/README.md#L81)과 달리 날짜만 입력하거나 초를 빼거나 UTC로 적어도 통과한다. `260302-fake-day`에서 `2026-02-30T15:00:00+09:00`이 3월 2일로 변환됐다.|[날짜 변환](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/content.config.ts#L22-L28) 전에 초·시간대·실제 달력 날짜를 검사한다. 정상 윤일은 허용하고 존재하지 않는 날은 거부한다.|
|A03 중간|제목·요약·태그를 공백 문자열로만 채워도 검사와 빌드가 성공한다. 빈 본문도 공개할 수 있다.|[문자열 검사](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/content.config.ts#L22-L28) 전 양 끝 공백을 제거한다. 본문·태그 필수 여부는 따로 정한다.|
|A04 중간|원문 A 09시, B 15시, 영어 A 17시, B 11시로 설정한다. 영어 최신 순이 11시 → 17시, 오래된 순이 17시 → 11시다. A의 목록 기계 판독 시각은 00시 UTC, 상세는 08시 UTC다.|[초기 정렬](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/lib/posts.ts#L322-L328)과 [카드의 시각](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostCardList.astro#L40-L45)은 원문, 표시값은 번역 기준이다. 같은 날짜 필드를 쓰거나 시각 차이를 거부한다. 기존 두 번역 쌍은 시각이 같다.|
|A05 중간|글 폴더에 파일을 두고 `<img src="./images/01.png" />`, `[받기](./files/demo.txt)`, `<audio src="./audio/demo.wav" />`로 참조하면 빌드는 성공하지만 해당 상대 위치에 파일이 생성되지 않는다.|[README](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/README.md#L78)에 [정상 예제의 import 방식](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/posts/logs/260510-long-post-asset-test/main.mdx#L14-L24)을 안내한다. 배포 산출물의 참조 주소와 파일 존재 여부를 함께 확인한다.|
|A06 낮음|대표 이미지 경로만 넣으면 대체 텍스트 누락을 거부한다. 두 값을 모두 넣어도 실제 상세에는 대표 이미지가 나타나지 않는다.|[스키마](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/content.config.ts#L31-L40)가 받는 필드를 [상세](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/src/components/PostDetailView.astro#L37-L69)에서 사용할지 명시한다. 표시를 지원하지 않으면 작성 가이드에 알린다.|

**정상 대조군** — 원문 초안, 번역 초안, 전체 초안, 글이 없는 상태에서 의도하지 않은 공개 글은 확인되지 않았다. 제목 누락·빈 요약·잘못된 태그 값·날짜 누락과 파싱 오류·메뉴/폴더 불일치·언어/파일명 불일치·미지원 번역·잘못된 슬러그·원문 없는 번역·대표 이미지 설명 누락을 빌드에서 차단했다. 단건과 동일 시각 여러 건은 양방향 정렬 후 원래 순서로 돌아왔다. 미래 날짜의 공개 글은 즉시 노출됐다. 예약 게시 요구가 없어 결함으로 집계하지 않았다.

## 페이지별 시나리오와 정상 동작

|경로·언어|한국어|영어|검증 결과와 관련 항목|
|---|---:|---:|---|
|홈 `/`, `/en/`|1페이지|1페이지|H1·H2 소개, 로고 복귀, 문서, 언어, 외부 링크, 헤더, 모션. F02·03·11·12·18|
|전체 `posts/`|165건|2건|H3 양방향 정렬·중복 클릭·첫 글·뒤로. F05·10·15|
|프론트 `posts/front-end/`|0건|0건|H3 두 언어 모두 빈 상태. F14|
|백엔드 `posts/backend/`|19건|0건|H3 한국어 정렬·상세, 영어 빈 상태. F05·14|
|인프라 `posts/infra/`|8건|0건|H3 한국어 정렬·상세, 영어 빈 상태. F05·14|
|AI `posts/ai/`|15건|0건|H3 한국어 정렬·상세, 영어 빈 상태. F05·14|
|로그 `posts/logs/`|123건|2건|H3 양 언어 정렬·상세. F05·15|
|상세 `posts/{주제}/{글}/`|165페이지|2페이지|H4·H5 직접 진입, 언어, 날짜, 태그, 목차, 이미지, 링크, 표·수식, 코드, 접기, 첨부. F01·04·06–10·13·16–20|
|없는 글·슬래시 생략|별도 검사|별도 검사|H4 누락 주소 404, 한국어 전체·영문 상세 한 곳씩 슬래시 생략 시 301로 정상 경로 안내. F21|
|글 작성·빌드|원문|번역|H6 격리 입력 18조합, 공개 파일 대조. A01–06|

- **공통 이동** — 키보드 건너뛰기 후 다음 Tab으로 본문 조작 요소에 도달했다. 접기 상태가 새로고침과 같은 브라우저 새 탭에 유지됐다. 홈 클릭 효과는 일반 클릭 때만 생성되고 문서 버튼과 모션 감소 설정에서는 나타나지 않았다. GitHub 링크의 새 창 속성과 `noreferrer`, 공개 프로필 HTTP 200을 확인했다.
- **목록·상세** — 167개 상세가 각 언어의 전체·주제 목록에 각각 한 번씩 연결됐다. 카드 334개의 제목·요약·시각이 상세와 일치했다. 모든 목록에서 표시 건수가 맞았고, 내용이 있는 목록은 순서 변경 후에도 글 집합이 같았다.
- **읽기·첨부** — 목차 728개가 모두 올바른 ID를 가리켰고 569개는 가림이 없었다. 본문 이미지 256개를 로컬에서 디코딩했다. 접기 영역 4개를 탭으로 열고 Enter로 닫았다. 두 언어의 테스트 PDF는 6,956B이며 PDF 서명과 새 탭 응답을 확인했다. 1.2초 WAV는 음소거 상태로 언어별 두 번 재생 시간이 증가했다. 이미지·음원·PDF에 404를 주입하고 복원한 뒤 재진입하면 다시 로드됐다.
- **오류·제약** — JavaScript를 끄면 카드 링크는 작동하고 정렬·접기·언어는 반응하지 않는다. 언어 전환 후 기존 절의 해시는 유지되지 않았다. 두 기능의 지원 정책은 확인되지 않아 별도 건수에 추가하지 않았다.

## 검증 환경과 재현

- Node.js 25.5.0, npm 11.8.0, Astro 6.3.1, Playwright 1.60.0. `npm run check` 13개 파일의 오류·경고·힌트 0건, `npm run build` 181페이지. 배포 워크플로의 [Node 22](https://github.com/gsgh3016/gsgh3016.github.io/blob/cc8f7ff888f8453d084b7f5b50d6786bf7169699/.github/workflows/deploy.yml#L26-L34) 환경 자체는 재실행하지 않았다.
- Chromium 148.0.7778.96에서 1440×900 기본 화면, 390×844·320×844 직접 진입과 좁은 화면 보조 캡처를 사용했다. 520/521, 700/701, 860/861, 980/981, 1520/1521px 경계는 해당 컴포넌트별로 확인했다. 글 목록의 좌우 폭은 로딩 직후와 안정 후를 구분했다.
- WebKit 26.4에서 181개 페이지의 모바일 폭을 측정하고 주요 동작은 표본으로 대조했다. Firefox는 15초 및 60초 기동 대기 모두 시간 초과로 앱 검증 전 중단됐다. 실제 휴대폰·스크린 리더, 원격 CI, 전체 배포 자산, 현장 성능 지표와 글의 기술적 정확성은 미검증이다.
- 공개 주소의 Chromium 390px 표본에서도 전체 165건 오름차순, 주제 링크 0개, 첫 h1 가림, 미번역 404와 정상 번역 200, SVG 디코딩과 WAV 재생 시작을 확인했다. 음질은 평가하지 않았다. 전체 181개 HTML은 공개 GET으로 확인했고 첨부 파일은 표본만 비교했다.
- 첫 자동화에서 본문에 여러 h1이 있어 글 제목 선택이 중단됐고, 터치와 저장 차단 검사는 페이지 전환 중 측정 오류가 났다. 상세 헤더로 선택 범위를 좁히고 이동 완료를 기다려 재실행했다. 이 중단은 제품 오류로 집계하지 않았다.

저장소 루트에서 같은 빌드를 열고 각 항목의 공개 링크 경로를 로컬 주소에 붙여 재현할 수 있다.

```sh
npm run check && npm run build
npm run preview -- --host 127.0.0.1 --port 43891
```

별도 터미널에서 생성된 페이지 수와 공개 미번역 주소를 확인한다.

```sh
find dist -name index.html | wc -l
curl -sS -o /dev/null -w '%{http_code}\n' https://gsgh3016.github.io/en/posts/infra/240326-operating-system-basics/
```

## 화면 증거

[전체 캡처 폴더](.memory/quality/e2e/BLOG-20261230/) · 각 이미지를 직접 열어 판독했다. `view` 파일은 실제 화면에 보이는 구간이며 나머지는 전체 페이지다. 전체 캡처 중에는 고정 헤더가 스크롤 지점에 찍히므로 제목 가림은 09의 실제 화면과 좌표로 대조한다. pass와 fail은 해당 장면의 확인 항목에만 적용한다.

|화면|판독 결과|
|---|---|
|[01 home](.memory/quality/e2e/BLOG-20261230/01_home-desktop-1440x900-z100.png)|pass · 소개와 문서 버튼이 보임. 파일 내용은 F03|
|[02 mobile](.memory/quality/e2e/BLOG-20261230/02_mobile-mobile-390x844-z100.png)|fail · 메뉴 아이콘 외에 주제 선택 경로가 보이지 않음|
|[03 collapsed](.memory/quality/e2e/BLOG-20261230/03_collapsed-mobile-390x844-z100.png)|pass · 접은 상태에서 다시 열 토글이 남음|
|[04 sorted](.memory/quality/e2e/BLOG-20261230/04_sorted-desktop-1440x900-z100.png)|pass · 영문 두 글 중 오래된 글이 먼저 표시됨|
|[05 empty](.memory/quality/e2e/BLOG-20261230/05_empty-mobile-390x844-z100.png)|fail · 0건에 정렬 두 개와 작성자용 경로 노출|
|[06 detail](.memory/quality/e2e/BLOG-20261230/06_detail-desktop-1440x900-z100.png)|pass · 한국어 본문·그림·오디오 배치 확인|
|[07 locale](.memory/quality/e2e/BLOG-20261230/07_locale-desktop-1440x900-z100.png)|pass · 같은 글의 영어 제목·본문·첨부 확인|
|[08 missing](.memory/quality/e2e/BLOG-20261230/08_missing-desktop-1440x900-z100.png)|fail · 미번역 글 전환 결과가 로컬 Astro 404|
|[09 anchor](.memory/quality/e2e/BLOG-20261230/09_anchor-desktop-1440x900-z100.png)|fail · 운영체제 글의 첫 목차 도착 위치에 고정 헤더가 겹침|
|[09 anchor view](.memory/quality/e2e/BLOG-20261230/09_anchor_view-desktop-1440x900-z100.png)|fail · 실제 화면에서 첫 제목이 가려지고 그림부터 보임|
|[10 asset](.memory/quality/e2e/BLOG-20261230/10_asset-mobile-390x844-z100.png)|pass · 좁은 화면에서 그림·캡션·오디오가 본문 폭 안에 배치|
|[11 emptytoc view](.memory/quality/e2e/BLOG-20261230/11_emptytoc_view-desktop-1440x900-z100.png)|fail · 오른쪽에 목차 제목만 남음|
|[12 list view](.memory/quality/e2e/BLOG-20261230/12_list_view-mobile-390x844-z100.png)|fail · 번호와 중첩 깊이를 알기 어려움|
|[13 posts view](.memory/quality/e2e/BLOG-20261230/13_posts_view-mobile-390x844-z100.png)|fail · 전체 165건 표시, 주제별 진입 경로 없음|
|[14 logs view](.memory/quality/e2e/BLOG-20261230/14_logs_view-mobile-390x844-z100.png)|pass · 영문 2건 제목·요약·날짜가 폭 안에 들어옴|
|[15 math view](.memory/quality/e2e/BLOG-20261230/15_math_view-mobile-390x844-z100.png)|pass · 390px 상단의 미분식 확인. 아래 표의 320px 결과는 16 참조|
|[16 overflow view](.memory/quality/e2e/BLOG-20261230/16_overflow_view-mobile-320x740-z100.png)|fail · 수치 미분 비교표의 열이 붙고 오른쪽 문자가 잘림|
|[17 overflow view](.memory/quality/e2e/BLOG-20261230/17_overflow_view-mobile-320x740-z100.png)|fail · Day 109의 두 열 제목이 붙어 보임|
|[18 overflow view](.memory/quality/e2e/BLOG-20261230/18_overflow_view-mobile-320x740-z100.png)|fail · C++ 표의 헤더가 밀리고 행 제목이 과도하게 분절됨|
|[19 webkit view](.memory/quality/e2e/BLOG-20261230/19_webkit_view-mobile-390x844-z100.png)|fail · WebKit에서 표 안 수식 배치 이상. 가로 이동량은 별도 계측|
|[20 longtoc view](.memory/quality/e2e/BLOG-20261230/20_longtoc_view-desktop-1440x900-z100.png)|fail · 긴 목차 옆 여백과 첫 화면 밖으로 밀린 본문|
|[21 hover](.memory/quality/e2e/BLOG-20261230/21_hover-desktop-1440x900-z100.png)|fail · 미선택 버튼 위에 포인터를 두자 두 버튼이 같아짐|
|[22 live404](.memory/quality/e2e/BLOG-20261230/22_live404-mobile-390x844-z100.png)|fail · 공개 주소에서 기본 GitHub Pages 404 확인|

## 교차 검토와 남은 범위

`$claude-cross-review`로 기준선, 시나리오, 본문 구조, 작성자 입력, 공개 응답, 외부 링크, 브라우저 실행·재검사 결과의 비식별 요약을 교차 검토했다. 초기 자동 승인 검토가 로컬 유래 자료의 전송을 차단한 뒤 사용자가 허용한 요약 범위로 시나리오와 본문 분석 검토를 다시 진행했다. 화면 판독과 실행은 직접 수행했고, Claude의 응답은 측정값 해석과 누락 점검에 사용했다. 예를 들어 즉시 리사이즈 값은 안정 후 다시 측정했고, 빈 대체 텍스트 전체를 오류로 간주하지 않았다.

기존 이슈 메모는 로컬 경로 정책으로 읽지 못해 과거 이슈와의 중복 여부는 판단하지 않았다. 점검 결과는 위 빌드와 검사 시점에 한정된다. 최초 진단 당시에는 수정과 배포를 수행하지 않았다. 이후의 수정과 재검 결과는 [보고서 첫 부분](#블로그-qa-보고서)에 기록했다.
