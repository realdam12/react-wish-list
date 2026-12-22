# Wish List · TypeScript

React + TypeScript로 구현한 위시리스트입니다.

## 실행

- `npm ci` — 의존성 설치
- `npm run dev` — 개발 서버
- `npm run check` — TypeScript 타입 검사
- `npm run lint` — Oxlint 검사
- `npm run build` — 타입 검사 후 배포 빌드

## 구조

- `src/type.ts`: Wish, WishDraft, WishUpdate, WishState
- `src/context/wish/`: 타입이 지정된 Context, 액션, 리듀서, 저장 로직
- `src/components/`: 목록, 추가 및 수정, 태그 자동완성, 달성률
- `src/hooks/`: 입력 폼 상태 및 날짜 갱신
- `src/utils/`: 날짜와 태그 계산

기존 CSS와 localStorage 키(`wish-list-local-v1`)는 유지합니다. 기존 위시 중 목표일 값이 없는 항목은 빈 문자열로 처리합니다.
