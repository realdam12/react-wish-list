# Wish List · JavaScript

React와 JavaScript로 구현한 위시리스트입니다.

## 주요 기능

- 위시 추가, 수정, 삭제 및 달성률 표시
- 태그 입력, 자동완성, 태그 필터 및 검색
- 목표일 D-Day 계산과 작성일 관리
- localStorage를 이용한 위시 목록 저장

## 실행

- `npm ci` — 의존성 설치
- `npm run dev` — 개발 서버
- `npm run lint` — Oxlint 검사
- `npm run build` — 배포 빌드

## 파일 구조

- `src/components/` — 위시 추가, 목록, 수정, 태그, 날짜 UI
- `src/context/wish/` — Context, 리듀서, 초기 데이터, 저장 로직
- `src/hooks/` — 폼 상태 및 날짜 갱신
- `src/utils/` — 태그 및 날짜 처리

기존 localStorage 키(`wish-list-local-v1`)를 사용합니다.
