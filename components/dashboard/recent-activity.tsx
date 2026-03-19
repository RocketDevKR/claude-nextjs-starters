import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { RECENT_ACTIVITIES } from '@/lib/constants'

/** 최근 활동 목록 카드 */
export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className='text-base'>최근 활동</CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {RECENT_ACTIVITIES.map((activity) => (
          <div key={activity.id} className='flex items-start gap-3'>
            <Avatar className='h-8 w-8 shrink-0'>
              <AvatarFallback className='text-xs'>
                {activity.user.slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <div className='flex-1 min-w-0'>
              <p className='text-sm font-medium truncate'>{activity.user}</p>
              <p className='text-xs text-muted-foreground'>{activity.action}</p>
            </div>
            <time className='text-xs text-muted-foreground whitespace-nowrap'>
              {activity.time}
            </time>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
