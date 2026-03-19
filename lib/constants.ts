import type { SiteConfig, NavLink, SidebarLink, Feature, StatCard, Activity } from '@/types'

/** 사이트 기본 설정 */
export const SITE_CONFIG: SiteConfig = {
  name: 'NextStarter',
  description: '모던 Next.js 스타터킷 — 빠르게 시작하는 웹 프로젝트의 기반',
  url: 'https://nextstarter.dev',
}

/** 헤더 네비게이션 링크 */
export const NAV_LINKS: NavLink[] = [
  { label: '홈', href: '/' },
  { label: '기능', href: '/#features' },
  { label: '기술 스택', href: '/tech-stack' },
  { label: '대시보드', href: '/dashboard' },
]

/** 푸터 링크 */
export const FOOTER_LINKS: NavLink[] = [
  { label: '개인정보처리방침', href: '/privacy' },
  { label: '이용약관', href: '/terms' },
  { label: 'GitHub', href: 'https://github.com' },
]

/** 사이드바 링크 */
export const SIDEBAR_LINKS: SidebarLink[] = [
  { label: '대시보드', href: '/dashboard', icon: 'LayoutDashboard' },
  { label: '분석', href: '/dashboard/analytics', icon: 'BarChart2' },
  { label: '사용자', href: '/dashboard/users', icon: 'Users' },
  { label: '설정', href: '/dashboard/settings', icon: 'Settings' },
]

/** 기능 소개 목록 */
export const FEATURES: Feature[] = [
  {
    title: 'Next.js 15 + TypeScript',
    description: '최신 App Router와 Server Components를 활용한 고성능 아키텍처.',
    icon: 'Zap',
  },
  {
    title: 'shadcn/ui 컴포넌트',
    description: '접근성을 갖춘 아름다운 UI 컴포넌트를 즉시 사용 가능.',
    icon: 'Layers',
  },
  {
    title: '다크 모드',
    description: 'next-themes로 라이트/다크 모드를 매끄럽게 전환.',
    icon: 'Moon',
  },
  {
    title: '폼 유효성 검증',
    description: 'react-hook-form + zod 조합으로 견고한 폼 처리.',
    icon: 'CheckCircle',
  },
  {
    title: 'Tailwind CSS v4',
    description: '최신 Tailwind로 빠르고 일관성 있는 스타일링.',
    icon: 'Paintbrush',
  },
  {
    title: '반응형 레이아웃',
    description: '모바일부터 데스크탑까지 완벽히 대응하는 레이아웃.',
    icon: 'Monitor',
  },
]

/** 대시보드 통계 카드 데이터 */
export const STAT_CARDS: StatCard[] = [
  { title: '총 사용자', value: '12,842', change: '+12%', trend: 'up' },
  { title: '이번 달 수익', value: '₩4,820,000', change: '+8.1%', trend: 'up' },
  { title: '활성 세션', value: '1,429', change: '-3.2%', trend: 'down' },
  { title: '전환율', value: '3.6%', change: '+0.4%', trend: 'up' },
]

/** 최근 활동 데이터 */
export const RECENT_ACTIVITIES: Activity[] = [
  { id: '1', user: '김민준', action: '새 프로젝트를 생성했습니다', time: '2분 전' },
  { id: '2', user: '이서연', action: '팀에 초대되었습니다', time: '15분 전' },
  { id: '3', user: '박지훈', action: '설정을 변경했습니다', time: '1시간 전' },
  { id: '4', user: '최수아', action: '보고서를 다운로드했습니다', time: '3시간 전' },
  { id: '5', user: '정도윤', action: '계정을 업그레이드했습니다', time: '어제' },
]
