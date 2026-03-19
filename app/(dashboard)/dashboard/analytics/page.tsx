import { PageHeader } from '@/components/common/page-header'
import { StatsCard } from '@/components/dashboard/stats-card'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { STAT_CARDS } from '@/lib/constants'

export default function AnalyticsPage() {
  return (
    <div className='p-6 md:p-8'>
      <PageHeader
        title='분석'
        description='트래픽, 전환율, 사용자 행동 데이터를 확인하세요.'
      />

      {/* 통계 카드 그리드 */}
      <div className='grid gap-4 sm:grid-cols-2 xl:grid-cols-4'>
        {STAT_CARDS.map((stat) => (
          <StatsCard key={stat.title} stat={stat} />
        ))}
      </div>

      {/* 차트 플레이스홀더 */}
      <div className='mt-8 grid gap-6 md:grid-cols-2'>
        <Card>
          <CardHeader>
            <CardTitle className='text-base'>방문자 추이</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='flex h-48 items-center justify-center rounded-lg bg-muted/50 text-sm text-muted-foreground'>
              차트 영역 (추후 구현)
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-base'>전환율 분석</CardTitle>
          </CardHeader>
          <CardContent>
            <div className='flex h-48 items-center justify-center rounded-lg bg-muted/50 text-sm text-muted-foreground'>
              차트 영역 (추후 구현)
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
