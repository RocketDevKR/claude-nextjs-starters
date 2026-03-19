import { Sidebar } from '@/components/layout/sidebar'

/** 대시보드 레이아웃 — 사이드바 + 콘텐츠 영역 */
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className='flex min-h-screen'>
      <Sidebar />
      <main className='flex-1 overflow-y-auto'>
        {children}
      </main>
    </div>
  )
}
