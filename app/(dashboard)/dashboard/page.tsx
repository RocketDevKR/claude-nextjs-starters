import { PageHeader } from '@/components/common/page-header'
import { StatsCard } from '@/components/dashboard/stats-card'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { STAT_CARDS } from '@/lib/constants'

export default function DashboardPage() {
  return (
    <div className='p-6 md:p-8'>
      <PageHeader
        title='대시보드'
        description='프로젝트의 전체 현황을 한눈에 확인하세요.'
      />

      {/* 통계 카드 그리드 */}
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {STAT_CARDS.map((stat) => (
          <StatsCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* 최근 활동 */}
      <div className='mt-8 max-w-lg'>
        <RecentActivity />
      </div>
    </div>
  )
}
