# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 명령어

```bash
npm run dev      # 개발 서버 (localhost:3000)
npm run build    # 프로덕션 빌드
npm run lint     # ESLint 실행
```

테스트 설정 없음.

## 아키텍처

### Route Groups (App Router)

두 개의 Route Group으로 완전히 분리된 레이아웃 구조:

- `app/(marketing)/` — Header + Footer 레이아웃. 현재 홈(`/`) 페이지만 존재
- `app/(dashboard)/dashboard/` — 사이드바 레이아웃. `/dashboard`, `/dashboard/analytics`, `/dashboard/users`, `/dashboard/settings`

`app/layout.tsx`가 루트 공통 Provider(`ThemeProvider`, `TooltipProvider`, `Toaster`)를 주입하고, 각 Route Group layout이 그 위에서 UI 쉘을 구성한다.

### 데이터 흐름

정적 목업 데이터만 사용. 모든 상수는 `lib/constants.ts` 단일 파일에서 관리:
- `SITE_CONFIG` — 사이트 메타데이터
- `NAV_LINKS` / `SIDEBAR_LINKS` / `FOOTER_LINKS` — 네비게이션
- `FEATURES` — 마케팅 기능 목록
- `STAT_CARDS` / `RECENT_ACTIVITIES` — 대시보드 더미 데이터

타입 정의는 `types/index.ts`에 집중.

### 컴포넌트 계층

```
components/
  ui/          — shadcn/ui 원본 (직접 수정 지양)
  common/      — 앱 전역 유틸리티 (Logo, ThemeToggle, PageHeader)
  layout/      — 쉘 컴포넌트 (Header, Footer, Sidebar, MobileNav)
  sections/    — 마케팅 페이지 섹션 (Hero, Features, CTA)
  dashboard/   — 대시보드 전용 (StatsCard, RecentActivity)
```

### 아이콘 매핑 패턴

`SIDEBAR_LINKS`, `FEATURES` 등 상수의 `icon` 필드는 문자열(예: `'BarChart2'`)로 저장되고, 컴포넌트 내부의 `iconMap` 객체로 실제 Lucide 컴포넌트와 연결된다. 새 아이콘 추가 시 상수와 해당 컴포넌트의 `iconMap` 양쪽을 모두 수정해야 한다.

### Client/Server 경계

- 기본적으로 모든 컴포넌트는 Server Component
- `usePathname`, `useState` 등 훅 사용 시에만 `'use client'` 선언
- Provider 래퍼(`providers/`)는 Server Layout에서 Client 훅을 격리하기 위해 별도 파일로 분리

### 스타일링

Tailwind CSS v4 + shadcn/ui. CSS 변수로 테마 토큰 관리(`--sidebar-*`, `--font-geist-*` 등). 다크모드는 `next-themes`로 처리.
