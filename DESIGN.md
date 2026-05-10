# DESIGN.md

> 목적: Codex/Claude Code/디자인 에이전트가 웹페이지, 랜딩페이지, 대시보드, 시각화 문서, PPT용 화면을 만들 때 **AI 생성물 특유의 투박함과 템플릿 냄새를 줄이고**, 실제 제품처럼 보이는 정석적·세련된 디자인을 생성하도록 하는 기준 문서다.
>
> 기준일: 2026-05-10
> 기본 언어: ko-KR

---

## 0. Design Philosophy

### Core Principle

좋은 디자인은 “더 화려한 디자인”이 아니라 **더 구체적인 디자인**이다.

AI 생성물은 보통 다음 문제로 티가 난다.

- 맥락 없이 그럴듯한 랜딩페이지 구조
- 모든 섹션이 같은 밀도와 같은 카드 구조
- 과한 그라디언트, 글로우, 추상 3D 오브젝트
- 실제 제품 상태가 없는 성공 화면 중심 목업
- 공허한 마케팅 카피
- 타이포그래피와 정보 위계의 어색함
- 컴포넌트 라이브러리 기본값을 그대로 쓴 흔적

이 문서의 목표는 위 패턴을 줄이고, **사용자 맥락, 정보 구조, 접근성, 성능, 타이포그래피, 상태 설계, 실제 데이터**를 기준으로 디자인을 생성하게 하는 것이다.

### Design Direction

디자인은 다음 우선순위를 따른다.

1. **명확성**: 사용자가 3초 안에 핵심을 이해해야 한다.
2. **맥락성**: 도메인, 사용자, 업무 상황에 맞아야 한다.
3. **접근성**: WCAG 2.2 AA 수준을 기본 합격선으로 본다.
4. **정보 위계**: 모든 것을 강조하지 않는다. 중요한 것만 살린다.
5. **실제성**: 실제 화면, 상태값, 로그, 데이터, 오류 상태를 포함한다.
6. **절제된 미감**: 장식보다 타이포, 여백, 대비, 질감을 우선한다.
7. **시스템화**: 색상, 간격, 타이포, 컴포넌트는 토큰으로 관리한다.

---

## 1. Context First

디자인을 시작하기 전에 반드시 다음 질문에 답한다.

```text
누가 보는가?
무엇을 결정해야 하는가?
어떤 상황에서 보는가?
사용자는 무엇을 가장 빨리 이해해야 하는가?
이 화면/문서는 어떤 감정을 주면 안 되는가?
실패/빈 상태/권한 없음/로딩 상태는 무엇인가?
```

### Domain Interpretation

| 도메인        | 우선 감각                            | 피해야 할 것                     |
| ------------- | ------------------------------------ | -------------------------------- |
| B2B SaaS      | 명확성, 신뢰, 업무 효율, 상태 가시성 | 과한 3D, 감성 일러스트 남발      |
| 공공/기관     | 안정성, 신뢰, 감사 가능성, 접근성    | 스타트업식 과장, 네온 그라디언트 |
| AI 서비스     | 근거, 제어권, 검증 가능성, 한계 명시 | “마법 같은 AI”, 추상 오브젝트    |
| 개발자 문서   | 코드, 플로우, API, 로그, 상태 전이   | 마케팅 카드, 공허한 슬로건       |
| 운영 콘솔     | 정보 밀도, 필터, 상태, 실패 대응     | 랜딩페이지식 히어로              |
| 밴드/아티스트 | 사진성, 질감, 무드, 타이포           | SaaS 스타일 카드 레이아웃        |

---

## 2. Anti-AI-Smell Rules

### 2.1 금지 패턴

다음 패턴은 명시적으로 피한다.

```text
보라/파랑 네온 그라디언트 기본 사용
추상 3D 구체, floating object, glassmorphism 남발
Hero → 3 Feature Cards → Pricing → FAQ → CTA 기본 템플릿
모든 섹션을 카드로 감싸기
rounded-2xl + shadow-lg + gradient button 반복
의미 없는 아이콘 3개 나열
“혁신적인”, “강력한”, “미래형”, “직관적인” 같은 빈 문구
실제 데이터 없는 dashboard mockup
성공 화면만 있고 오류/빈/권한 없음 상태가 없는 디자인
모든 섹션이 같은 폭, 같은 여백, 같은 강조도
```

### 2.2 권장 패턴

```text
실제 제품 화면 또는 실제 데이터 예시 사용
섹션마다 레이아웃 밀도와 강조도 변주
카드, 표, 타임라인, 다이어그램, 코드 블록, 로그 예시를 혼합
CTA는 하나의 주 행동을 중심으로 정리
제품 상태를 success / loading / empty / error / permission denied까지 설계
장식보다 정보 위계와 타이포그래피 우선
사진, 캡처, 도식, 질감, 미세 border를 활용
```

### 2.3 AI 냄새 자가 점검

```text
[ ] 랜딩페이지 구조가 너무 뻔하지 않은가?
[ ] 모든 카드가 같은 크기와 같은 그림자를 쓰지 않는가?
[ ] 보라/파랑 그라디언트에 의존하지 않는가?
[ ] 추상 이미지 대신 실제 정보가 들어갔는가?
[ ] 공허한 카피를 제거했는가?
[ ] 실패/빈/권한 없음/로딩 상태를 설계했는가?
[ ] 버튼과 CTA 우선순위가 명확한가?
[ ] 타이포그래피가 한글 기준으로 자연스러운가?
[ ] 컴포넌트 기본값을 그대로 쓰지 않았는가?
[ ] 사람이 편집한 듯한 선택과 삭제가 보이는가?
```

---

## 3. Baseline Quality Gates

### 3.1 Accessibility

최종 합격선은 **WCAG 2.2 AA**로 둔다.

| 항목             | 기준                                |
| ---------------- | ----------------------------------- |
| 일반 텍스트 대비 | 4.5:1 이상                          |
| 큰 텍스트 대비   | 3:1 이상                            |
| 비텍스트 UI 대비 | 3:1 이상                            |
| 포인터 타깃      | 최소 24×24 CSS px                   |
| 터치 친화 타깃   | 40–44px 이상 권장                   |
| 키보드 탐색      | 모든 주요 경로 가능                 |
| 포커스 표시      | 항상 명확히 표시                    |
| 모션             | `prefers-reduced-motion` 존중       |
| 인증             | 기억/퍼즐 의존 인증만 제공하지 않기 |
| 반복 입력        | 이미 받은 정보 재입력 최소화        |

### 3.2 Performance

공개 전 성능 예산은 다음을 기본값으로 둔다.

| Metric |  Target |
| ------ | ------: |
| LCP    |  ≤ 2.5s |
| INP    | ≤ 200ms |
| CLS    |   ≤ 0.1 |

성능 개선 우선순위:

1. 초기 JS 감소
2. 이미지 크기와 포맷 최적화
3. 폰트 로딩 최적화
4. 긴 JS task 분해
5. 이미지/iframe 영역 사전 예약
6. RUM 기반 field data 수집

### 3.3 Responsive

```text
Mobile first.
작은 화면 단일 컬럼부터 시작한다.
디바이스명이 아니라 콘텐츠와 가용 공간을 기준으로 breakpoint를 잡는다.
본문 폭은 데스크톱에서 대체로 75자 내외를 넘기지 않는다.
```

권장 breakpoint:

| Name         |       Width | Behavior                                 |
| ------------ | ----------: | ---------------------------------------- |
| Mobile small |     < 480px | 1 column, compact nav                    |
| Mobile large |   480–767px | 1 column, selected 2-up allowed          |
| Tablet       |  768–1023px | 2-column grid allowed                    |
| Desktop      | 1024–1279px | full nav, 2–4 column layouts             |
| Wide         |    ≥ 1280px | max container, stronger editorial layout |

---

## 4. Typography

### 4.1 Font Stack

```css
font-family:
  Inter,
  Pretendard,
  -apple-system,
  BlinkMacSystemFont,
  "Segoe UI",
  system-ui,
  sans-serif;
```

한글 중심 서비스에서는 Pretendard, SUIT, Noto Sans KR 계열을 우선 고려한다. 영문 SaaS 느낌만 강한 Inter 단독 사용은 한글에서 어색할 수 있다.

### 4.2 Korean Typography Defaults

```css
body {
  font-size: 16px;
  line-height: 1.62;
  letter-spacing: -0.01em;
  word-break: keep-all;
  overflow-wrap: anywhere;
}

p {
  max-width: 680px;
}

h1 {
  font-size: clamp(40px, 7vw, 88px);
  line-height: 1.05;
  letter-spacing: -0.04em;
  font-weight: 700;
}
```

### 4.3 Type Scale

| Token        |    Size | Weight | Line Height | Use                    |
| ------------ | ------: | -----: | ----------: | ---------------------- |
| `display-xl` | 72–88px |    700 |        1.05 | 대형 hero, 브랜드 선언 |
| `display-lg` | 56–64px |    700 |        1.08 | 랜딩 주요 헤드라인     |
| `heading-1`  | 44–48px |    700 |        1.15 | 페이지 제목            |
| `heading-2`  | 32–36px |    650 |         1.2 | 섹션 제목              |
| `heading-3`  | 24–28px |    650 |        1.25 | 카드/패널 제목         |
| `heading-4`  | 20–22px |    600 |         1.3 | 소제목                 |
| `body-lg`    |    18px |    400 |         1.6 | 리드 문장              |
| `body-md`    |    16px |    400 |        1.62 | 기본 본문              |
| `body-sm`    |    14px |    400 |         1.5 | 보조 정보              |
| `caption`    | 12–13px |    500 |         1.4 | 라벨, 메타 정보        |
| `button`     | 14–15px |    600 |         1.3 | 버튼                   |

### 4.4 Typography Rules

Do:

- 제목 크기보다 **본문 폭, 행간, 계층**을 먼저 조정한다.
- 한글 제목에는 과도한 `font-black`을 피한다.
- 본문은 `text-gray-400`처럼 지나치게 흐리게 두지 않는다.
- 제목과 본문 사이의 위계를 색상보다 크기, 굵기, 여백으로 만든다.

Don't:

- 모든 제목에 `tracking-tight`를 무조건 적용하지 않는다.
- 모든 문장을 중앙 정렬하지 않는다.
- 긴 본문을 900px 이상 폭으로 펼치지 않는다.
- 배지/칩에 ALL CAPS를 남용하지 않는다.

---

## 5. Color System

### 5.1 Principles

- 색상은 장식이 아니라 **상태, 위계, 브랜드 신호**를 전달해야 한다.
- Primary color는 dominant CTA와 핵심 상태에만 제한적으로 쓴다.
- 링크 색과 primary CTA 색은 역할을 분리한다.
- 상태 전달은 색상만으로 하지 않는다. 텍스트, 아이콘, 패턴을 함께 사용한다.

### 5.2 Neutral Foundation

```css
:root {
  --color-bg: #ffffff;
  --color-surface: #f7f7f8;
  --color-surface-soft: #fafafa;
  --color-border: #d9d9de;
  --color-border-strong: #9a9aa1;

  --color-text: #111113;
  --color-text-muted: #5f6068;
  --color-text-subtle: #8b8c93;

  --color-primary: #5b3ff2;
  --color-primary-pressed: #472ec7;
  --color-link: #1d70b8;

  --color-success: #157f3b;
  --color-warning: #b35c00;
  --color-error: #c5221f;
  --color-focus: #ffdd00;
}
```

### 5.3 Anti-Pattern

```text
보라/파랑/민트 그라디언트를 AI 서비스의 기본값으로 쓰지 않는다.
배경 전체에 primary color를 넓게 깔지 않는다.
CTA, 링크, 상태 색상을 같은 색으로 섞지 않는다.
```

### 5.4 Recommended Aesthetic Palettes

#### Enterprise / Public Sector

```text
Background: white / warm gray
Text: near black / charcoal
Accent: deep blue, muted teal, restrained purple
Texture: hairline border, light grid, actual UI screenshot
```

#### AI Product / Developer Tool

```text
Background: white or dark slate
Accent: single strong primary color
Supporting: code block gray, status green/orange/red
Texture: terminal/log/table/screenshot
```

#### Creative / Band / Editorial

```text
Background: black / off-white / desaturated earth tone
Accent: one symbolic color only
Texture: photo grain, scan texture, imperfect typography
```

---

## 6. Layout

### 6.1 Container

```css
.container {
  width: min(100% - 32px, 1200px);
  margin-inline: auto;
}

.container-wide {
  width: min(100% - 32px, 1440px);
  margin-inline: auto;
}

.reading-width {
  max-width: 680px;
}
```

### 6.2 Spacing

4px 기반 scale을 사용한다.

| Token      | Value | Use                     |
| ---------- | ----: | ----------------------- |
| `space-1`  |   4px | fine gap                |
| `space-2`  |   8px | compact gap             |
| `space-3`  |  12px | small controls          |
| `space-4`  |  16px | default gap             |
| `space-6`  |  24px | card inner padding      |
| `space-8`  |  32px | section inner gap       |
| `space-12` |  48px | block gap               |
| `space-16` |  64px | section gap             |
| `space-24` |  96px | large marketing section |
| `space-30` | 120px | hero section            |

### 6.3 Layout Variance

AI 냄새를 줄이려면 모든 섹션을 같은 grid로 만들지 않는다.

섞어 쓸 것:

- Editorial hero
- Dense table
- Product screenshot band
- Asymmetric two-column
- Timeline
- Stepper
- Architecture diagram
- Log/code block
- Feature matrix
- Compact stats row
- FAQ accordion

금지:

```text
모든 섹션 = 제목 + 설명 + 카드 3개
모든 카드 = 아이콘 + 제목 + 설명
모든 CTA = gradient button
```

---

## 7. Components

### 7.1 Buttons

#### Primary Button

```css
.button-primary {
  min-height: 44px;
  padding: 10px 18px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: var(--color-primary);
  color: white;
  font-weight: 600;
}
```

Rules:

- 한 화면에 primary CTA는 1개를 원칙으로 한다.
- 버튼은 pill을 기본값으로 쓰지 않는다. 일반 버튼은 8–10px radius를 기본으로 한다.
- Secondary는 outline 또는 ghost로 둔다.
- Disabled 상태는 색만 흐리게 하지 말고 cursor, aria, 설명을 함께 고려한다.

### 7.2 Cards

```css
.card {
  border: 1px solid var(--color-border);
  border-radius: 12px;
  background: var(--color-bg);
  padding: 24px;
}
```

Rules:

- 한 카드에는 한 주제만 담는다.
- 카드 전체를 클릭 가능하게 만들 경우 focus, accessible name, nested button 문제를 확인한다.
- 카드가 필요 없는 정보는 카드로 감싸지 않는다.
- 그림자는 기본값이 아니다. border와 여백을 먼저 사용한다.

### 7.3 Tables

운영형/엔터프라이즈 화면에서는 카드를 남발하지 말고 표를 적극 사용한다.

Use tables for:

- 권한 목록
- 모델 비교
- 비용/요금 비교
- 상태/로그
- 정책 매핑
- 평가 결과

Table rules:

- 헤더는 sticky 가능하되 포커스를 가리지 않는다.
- 숫자는 오른쪽 정렬한다.
- 상태는 색상 + 텍스트를 함께 쓴다.
- 빈 셀은 의미 있는 dash 또는 설명을 둔다.

### 7.4 Forms

Rules:

- placeholder-only label 금지
- label은 입력 위에 둔다.
- hint, inline error, error summary를 함께 제공한다.
- `autocomplete`를 적극 사용한다.
- 이미 받은 정보는 다시 입력시키지 않는다.

Minimal form pattern:

```html
<form novalidate>
  <div role="alert" tabindex="-1" hidden>
    <h2>입력 오류가 있습니다</h2>
    <ul>
      <li><a href="#email">올바른 이메일 주소를 입력해 주세요.</a></li>
    </ul>
  </div>

  <label for="email">이메일 주소</label>
  <p id="emailHint">주요 알림을 받을 주소입니다.</p>
  <input
    id="email"
    name="email"
    type="email"
    autocomplete="email"
    aria-describedby="emailHint emailError"
    aria-invalid="true"
  />
  <p id="emailError">올바른 이메일 주소를 입력해 주세요.</p>

  <button type="submit">계속</button>
</form>
```

### 7.5 Modals

Rules:

- 차단형 과업에만 쓴다.
- 단순 안내는 modal 대신 inline alert, banner, status region을 사용한다.
- 열릴 때 focus를 내부로 이동한다.
- 닫힐 때 원래 trigger로 focus를 돌린다.
- Esc/닫기 버튼을 제공한다.

### 7.6 Status Feedback

| Pattern       | Use                              |
| ------------- | -------------------------------- |
| Inline error  | 입력 필드 오류                   |
| Error summary | 폼 전체 오류                     |
| Status region | 비차단 업데이트                  |
| Message bar   | 화면 단위 정보                   |
| Alert dialog  | 즉시 확인이 필요한 차단형 경고   |
| Toast         | 중요도가 낮고 회복 가능한 피드백 |

Toast에 중요한 오류를 숨기지 않는다.

---

## 8. Content & UX Writing

### 8.1 Writing Principles

- 사용자 언어를 쓴다.
- 첫 문장에 결론 또는 다음 행동을 둔다.
- 짧은 문장, 능동태, 현재형을 기본으로 한다.
- 내부 용어, 추상어, 과장어를 줄인다.
- “AI가 알아서 처리합니다”보다 처리 단계와 한계를 설명한다.

### 8.2 Banned Generic Copy

```text
혁신적인
강력한
최첨단
미래형
사용자 친화적인
직관적인
생산성을 극대화하는
업무를 혁신하는
새로운 차원의 경험
AI로 모든 것을 자동화
```

### 8.3 Better Copy Pattern

Bad:

```text
AI 기반으로 업무 효율을 혁신합니다.
```

Better:

```text
문서 수집, 전처리, 임베딩, 검색, 답변 생성, 근거 확인까지 하나의 파이프라인으로 관리합니다.
```

Bad:

```text
강력한 보안 기능을 제공합니다.
```

Better:

```text
사용자 역할에 따라 문서 접근 범위를 제한하고, 검색·다운로드·답변 생성 이력을 감사 로그로 남깁니다.
```

---

## 9. AI Product Design Rules

AI 제품은 “마법”처럼 보이게 하지 않는다. 사용자는 결과를 검증하고 통제할 수 있어야 한다.

### Must Include

```text
입력 데이터 출처
처리 단계
모델/파이프라인 상태
근거 문서 또는 citation
신뢰도 또는 한계
재시도/수정/되돌리기 경로
감사 로그 또는 이력
권한 제한 상태
```

### AI UI State Examples

| State              | Required UX                                    |
| ------------------ | ---------------------------------------------- |
| Processing         | 어떤 단계인지 표시: 수집/전처리/검색/생성/검증 |
| Partial result     | 일부 결과임을 명시하고 남은 작업 표시          |
| Low confidence     | 근거 부족, 재검색, 사용자 확인 유도            |
| Permission denied  | 어떤 권한이 필요한지 설명                      |
| No result          | 검색 조건 수정, 범위 확장 제안                 |
| Hallucination risk | 원문 근거가 없음을 명확히 표시                 |
| Timeout            | 재시도, 범위 축소, 백그라운드 처리 여부 표시   |

---

## 10. Visual Assets

### 10.1 Prefer Real Assets

우선순위:

1. 실제 제품 스크린샷
2. 실제 데이터로 만든 표/그래프
3. 아키텍처 다이어그램
4. 프로세스 플로우
5. 사진/현장 이미지
6. 절제된 일러스트
7. 추상 3D 오브젝트는 최후순위

### 10.2 Texture

AI 냄새를 줄이기 위해 다음 질감을 제한적으로 쓴다.

- 미세한 paper grain
- scan texture
- hairline grid
- 실제 UI 캡처의 shadow
- mono line diagram
- code/log block

주의:

```text
질감은 브랜드/도메인에 맞을 때만 사용한다.
공공/엔터프라이즈에서는 과한 노이즈와 장식성 질감을 피한다.
```

---

## 11. Web Page Patterns

### 11.1 SaaS / AI Landing Page

기본 템플릿을 그대로 쓰지 않는다.

Bad structure:

```text
Hero
3 Feature Cards
How it works
Testimonials
Pricing
FAQ
CTA
```

Better structure:

```text
Problem in real workflow
Actual product surface
Pipeline / architecture
Permission and governance
Operational states
Evidence / metrics
Adoption path
CTA
```

### 11.2 Enterprise Console

Include:

- 검색/필터
- 상태 chip
- 테이블
- 로그 또는 이벤트 타임라인
- 빈 상태
- 권한 없음 상태
- 설정 변경 전 확인
- 위험 작업 confirm

Avoid:

- 큰 hero section
- 장식형 feature card
- 추상 일러스트 중심 empty state

### 11.3 Developer Documentation

Include:

- 빠른 시작
- 환경 변수
- 설치 명령어
- API example
- error code
- troubleshooting
- version compatibility

Avoid:

- 마케팅 카피 중심 문서
- 복사 불가능한 이미지 코드
- 실제 실행 명령 없는 설명

### 11.4 Personal Tech Blog Hero

개인 기술 블로그의 첫 화면은 “완성된 서비스 랜딩페이지”보다 **작성자의 이름, 기술 축, 공개 문서로 이어지는 관문**에 가깝게 설계한다.

권장 구조:

```text
상단 헤더: 로고/이름 + 글 카테고리 메뉴 + 우측 직접 링크
Hero: 화면 대부분을 차지하는 대형 블로그 이름 또는 작성자명
Subcopy: 무엇을 기록하는 블로그인지 설명하는 1문장
CTA: 이력서, 포트폴리오, GitHub 등 1-2개 공개 문서 링크
Below fold: 최근 글, 대표 글, 카테고리, 작업 로그
```

Rules:

- 첫 viewport에서는 `gsgh3016 기술 블로그`처럼 사이트 주인과 성격을 가장 크게 보여준다.
- 히어로 타이포그래피는 화면의 주된 시각 요소가 될 수 있다. 단, 한글 줄바꿈과 모바일 폭을 먼저 검증한다.
- 첫 화면 CTA는 1-2개로 제한하고, 이력서/포트폴리오처럼 방문자의 다음 행동이 분명한 문서 링크를 우선한다.
- 헤더 메뉴는 앞으로 채울 게시글 카테고리의 자리로 둔다. 예: 프론트, 백엔드, 인프라, AI, 로그.
- 우측 코너에는 GitHub, Email, RSS처럼 바로 열어야 하는 작은 direct action만 둔다.
- 상태 패널, 글감 카드, 설명 블록은 첫 화면을 빽빽하게 만들면 아래 fold로 내린다.
- 장식은 배경 질감, 얇은 선, 작은 인터랙션 정도로 제한하고, 히어로 텍스트보다 강해지지 않게 한다.
- 이 화면은 채용/협업/동료 개발자 방문자를 동시에 고려하되, 과장된 자기소개보다 실제 문서와 글로 이어지게 한다.

---

## 12. Motion

### 12.1 Principles

- motion은 의미 있는 상태 변화에만 사용한다.
- 장식용 motion은 최소화한다.
- reduced motion 설정을 존중한다.

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}
```

### 12.2 Duration

| Motion                  |  Duration |
| ----------------------- | --------: |
| Small feedback          | 100–150ms |
| Button/state transition | 120–180ms |
| Panel open/close        | 180–240ms |
| Page transition         | 200–320ms |

### 12.3 Easter Egg Motion

개인 사이트나 포트폴리오에서는 작은 이스터 에그성 motion을 허용한다. 단, 핵심 탐색과 읽기를 방해하지 않는 **부수적 피드백**이어야 한다.

클릭 파동 패턴:

```text
사용자가 비어 있는 hero/background 영역을 클릭한다.
포인터 좌표를 origin으로 낮은 대비의 원형 파동이 1회 퍼진다.
파동은 450-700ms 안에 사라진다.
버튼, 링크, 메뉴, 입력 요소 클릭에서는 발생하지 않는다.
prefers-reduced-motion: reduce 에서는 비활성화한다.
```

Rules:

- 파동은 텍스트와 CTA를 가리지 않도록 opacity, mix-blend, z-index를 낮게 둔다.
- 여러 번 클릭해도 DOM node가 무한히 쌓이지 않게 animation 종료 후 제거한다.
- 키보드 사용자는 동일 기능을 알 필요가 없으므로 필수 기능이나 안내 문구로 만들지 않는다.
- mobile에서는 터치 피드백과 충돌하지 않도록 크기와 duration을 줄이거나 비활성화할 수 있다.
- 이스터 에그는 브랜드 감각을 더하는 수준에 머물러야 하며, 성능과 접근성을 희생하면 제거한다.

---

## 13. Implementation Defaults

### 13.1 HTML Shell

```html
<!doctype html>
<html lang="ko-KR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>서비스명</title>
  </head>
  <body>
    <a class="skip-link" href="#main">본문으로 건너뛰기</a>
    <header>...</header>
    <main id="main">...</main>
    <footer>...</footer>
  </body>
</html>
```

### 13.2 CSS Foundation

```css
* {
  box-sizing: border-box;
}

html {
  color-scheme: light dark;
}

body {
  margin: 0;
  font-family:
    Inter,
    Pretendard,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    system-ui,
    sans-serif;
  font-size: 16px;
  line-height: 1.62;
  letter-spacing: -0.01em;
  color: var(--color-text);
  background: var(--color-bg);
  word-break: keep-all;
  overflow-wrap: anywhere;
}

a {
  color: var(--color-link);
  text-decoration: underline;
  text-underline-offset: 0.15em;
}

:focus-visible {
  outline: 3px solid var(--color-focus);
  outline-offset: 2px;
}

.skip-link {
  position: absolute;
  left: -9999px;
  top: 0;
  z-index: 1000;
  background: var(--color-bg);
  padding: 8px 16px;
}

.skip-link:focus {
  left: 16px;
  top: 16px;
}
```

---

## 14. Design Review Checklist

### P0: Must Pass Before Release

```text
[ ] WCAG 2.2 AA 핵심 위반이 없는가?
[ ] 텍스트/비텍스트 대비 기준을 만족하는가?
[ ] 키보드만으로 모든 주요 경로를 사용할 수 있는가?
[ ] 포커스가 명확히 보이는가?
[ ] 작은 화면에서 핵심 작업이 가능한가?
[ ] LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 목표를 만족하는가?
[ ] 로딩/빈/오류/권한 없음 상태가 설계되어 있는가?
[ ] 폼 오류가 error summary + inline error로 제공되는가?
[ ] 비필수 쿠키/추적은 동의 전에 설정되지 않는가?
[ ] 링크는 링크처럼 보이는가?
```

### P1: Product Quality

```text
[ ] 정보 구조가 사용자 과업 중심인가?
[ ] 메뉴 라벨이 명확하고 정보향이 있는가?
[ ] 모든 섹션이 같은 레이아웃으로 반복되지 않는가?
[ ] CTA 우선순위가 하나로 정리되어 있는가?
[ ] 타이포그래피가 한글/영문 혼용에서도 자연스러운가?
[ ] 실제 데이터, 실제 화면, 실제 상태가 반영되어 있는가?
[ ] reduced motion, high contrast, 다국어 확장성을 고려했는가?
```

### P2: Anti-AI-Smell Polish

```text
[ ] 추상 3D/글로우/그라디언트 장식을 제거하거나 제한했는가?
[ ] 카드 남발을 줄이고 표/도식/캡처/로그를 섞었는가?
[ ] 공허한 마케팅 문구를 구체적 설명으로 바꿨는가?
[ ] 컴포넌트 라이브러리 기본값을 그대로 쓰지 않았는가?
[ ] 사람의 편집 흔적이 보이는가?
[ ] 중요하지 않은 정보를 과감히 덜어냈는가?
```

---

## 15. Prompting Guide for Design Agents

디자인 에이전트에게는 “세련되게”라고 지시하지 않는다. 다음처럼 구체적으로 지시한다.

```text
SaaS 템플릿처럼 보이지 않게 디자인한다.
보라/파랑 그라디언트, 추상 3D 오브젝트, feature card 3개 배열을 기본값으로 사용하지 않는다.
카드 컴포넌트는 꼭 필요한 곳에만 사용한다.
타이포그래피와 정보 위계를 중심으로 설계한다.
실제 제품 화면, 상태값, 로그, 테이블, 오류 상태를 포함한다.
모든 섹션의 레이아웃이 동일하지 않도록 변주한다.
CTA는 하나의 주 행동을 중심으로 정리한다.
WCAG 2.2 AA, Core Web Vitals, 모바일 우선 반응형을 기본 품질 게이트로 삼는다.
```

더 강한 제약:

```text
Dribbble식 랜딩페이지가 아니라 실제 운영 중인 B2B 제품/콘솔/문서처럼 보여야 한다.
장식보다 정보 구조를 우선하고, 성공 화면뿐 아니라 오류/빈/권한 없음/로딩 상태를 설계한다.
```

---

## 16. Do / Don't Summary

### Do

- 사용자 과업과 의사결정 기준을 먼저 잡는다.
- 실제 화면, 실제 데이터, 실제 상태를 넣는다.
- WCAG 2.2 AA와 Web Vitals를 품질 게이트로 둔다.
- 한글 타이포그래피를 별도로 조정한다.
- 색상보다 위계, 여백, 대비, 질감을 사용한다.
- 카드 외에 표, 로그, 다이어그램, 타임라인을 섞는다.
- 실패 상태와 운영 상태를 설계한다.
- 디자인 토큰으로 일관성을 관리한다.

### Don't

- “AI”, “미래”, “혁신”을 시각 장식으로만 표현하지 않는다.
- 보라/파랑 그라디언트를 기본값으로 쓰지 않는다.
- 모든 정보를 카드로 만들지 않는다.
- 모든 CTA를 크게 만들지 않는다.
- 컴포넌트 라이브러리 기본 radius/shadow를 그대로 반복하지 않는다.
- placeholder-only label을 쓰지 않는다.
- 중요한 오류를 toast에만 숨기지 않는다.
- 색상만으로 상태를 전달하지 않는다.

---

## 17. Final Rule

디자인이 AI처럼 보이는 이유는 대체로 “못생겨서”가 아니라 **선택과 삭제가 부족해서**다.

항상 다음을 명확히 한다.

```text
무엇을 강조할지
무엇을 숨길지
어떤 감정을 줄지
어떤 맥락에서 쓰일지
어떤 실패 상태까지 책임질지
```

이 다섯 가지가 명확하면 AI 냄새는 크게 줄어든다.
