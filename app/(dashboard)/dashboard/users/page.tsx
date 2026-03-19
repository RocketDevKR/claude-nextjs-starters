import { PageHeader } from '@/components/common/page-header'
import { RecentActivity } from '@/components/dashboard/recent-activity'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function UsersPage() {
  return (
    <div className='p-6 md:p-8'>
      <PageHeader
        title='사용자'
        description='등록된 사용자 목록과 최근 활동을 관리하세요.'
      />

      <div className='grid gap-6 md:grid-cols-3'>
        {/* 요약 카드 */}
        <Card>
          <CardHeader>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              총 사용자
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>12,842</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              이번 달 신규
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>1,204</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className='text-sm font-medium text-muted-foreground'>
              활성 사용자
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className='text-2xl font-bold'>8,531</p>
          </CardContent>
        </Card>
      </div>

      {/* 최근 활동 */}
      <div className='mt-8 max-w-lg'>
        <RecentActivity />
      </div>
    </div>
  )
}
