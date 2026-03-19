import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { StatCard } from '@/types'

interface StatsCardProps {
  stat: StatCard
}

/** 대시보드 통계 카드 — 수치, 변동폭, 트렌드 표시 */
export function StatsCard({ stat }: StatsCardProps) {
  const TrendIcon =
    stat.trend === 'up' ? TrendingUp : stat.trend === 'down' ? TrendingDown : Minus

  const badgeVariant =
    stat.trend === 'up' ? 'default' : stat.trend === 'down' ? 'destructive' : 'secondary'

  return (
    <Card>
      <CardHeader className='flex flex-row items-center justify-between pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {stat.title}
        </CardTitle>
        <Badge variant={badgeVariant} className='flex items-center gap-1 text-xs'>
          <TrendIcon className='h-3 w-3' />
          {stat.change}
        </Badge>
      </CardHeader>
      <CardContent>
        <p className='text-2xl font-bold'>{stat.value}</p>
      </CardContent>
    </Card>
  )
}
