---
name: repo-memory
description: Use in the gsgh3016.github.io repo when recording project evidence, updating current action items, answering status questions, or keeping local memory aligned with implementation work.
---

# Repo Memory

## 핵심 규칙

`.memory/`는 지속적으로 남길 프로젝트 증적을 위한 공간이다. 간결하게 작성하고, 기본 언어는 한국어로 두며, 확인된 사실과 추정/계획을 분리한다.

## 진입점

상태 확인이나 계획 작업에서는 먼저 아래 파일을 읽는다.

- `.memory/path-map.md`
- `.memory/issues/current-action-items.md`
- `.memory/projects/gsgh3016-github-io.md`

사용자가 "현재 남은 일은?", "어디까지 됐어?"처럼 짧게 상태를 물으면 `.memory/issues/current-action-items.md`를 먼저 기준으로 답하고, 필요하면 git 상태로 보강한다.

## 디렉터리 구조

```text
.memory/
  projects/
  issues/
    current-action-items.md
  scenarios/
  tests/
  retrospectives/
  decisions/
  integrations/
```

폴더별 용도:

- `projects/`: 프로젝트 정체성, 저장소 사실, 현재 가정.
- `issues/`: 현재 작업, 액션 아이템, issue-level 상태.
- `scenarios/`: 방문자와 작성자 시나리오.
- `tests/`: 검증 명령, 결과, 알려진 빈틈.
- `retrospectives/`: 완료된 작업 단위의 회고.
- `decisions/`: 확정 또는 보류된 아키텍처/제품 결정.
- `integrations/`: GitHub Pages와 외부 서비스 관련 기록.

## 작성 규칙

- 증적은 한국어로 작성한다. 코드 식별자, 명령어, 도구명, 제품명, 외부 인용은 원문 유지가 더 명확하면 그대로 둔다.
- 긴 서사보다 짧은 날짜별 기록을 선호한다.
- 현재 범위와 후속 백로그를 분리한다.
- 모든 생각을 기록하지 말고, 나중에 상태 판단에 필요한 프로젝트 상태만 남긴다.
- 확정되지 않은 결정은 assumption 또는 pending decision으로 표시한다.

## 현재 액션 아이템

`.memory/issues/current-action-items.md`에는 아래 항목을 유지한다.

- 기준일
- 현재 상태
- 현재 브랜치
- 현재 범위
- 지금 이 레포에서 끝내야 할 일
- 후속 백로그
- 상태 질문 응답 기준

구현이 scope, status, verification, risk를 바꾸면 같은 작업 단위 안에서 이 파일을 갱신한다.

## 검증 기록

미래에 유용한 증거가 되는 명령은 `.memory/tests/verification.md`에 기록한다.

각 항목에는 아래를 포함한다.

- 날짜와 작업 범위
- 명령
- 통과/실패 또는 실행할 수 없었던 이유
- 짧은 해석

sandbox, 의존성, 초기 설정 부재로 생긴 실패는 원인을 확인하기 전까지 코드 실패로 단정하지 않는다.

## 최종 보고

작업을 마칠 때는 아래를 보고한다.

- 실제 변경 파일
- 검증 명령과 결과
- 필요할 경우 현재 untracked 또는 modified 상태
- 현재 범위에 남은 일과 후속 백로그의 분리
