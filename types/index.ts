/** 네비게이션 링크 타입 */
export interface NavLink {
  label: string
  href: string
}

/** 사이드바 링크 타입 */
export interface SidebarLink {
  label: string
  href: string
  icon: string
}

/** 사이트 설정 타입 */
export interface SiteConfig {
  name: string
  description: string
  url: string
}

/** 통계 카드 타입 */
export interface StatCard {
  title: string
  value: string
  change: string
  trend: 'up' | 'down' | 'neutral'
}

/** 기능 소개 타입 */
export interface Feature {
  title: string
  description: string
  icon: string
}

/** 최근 활동 타입 */
export interface Activity {
  id: string
  user: string
  action: string
  time: string
  avatar?: string
}
