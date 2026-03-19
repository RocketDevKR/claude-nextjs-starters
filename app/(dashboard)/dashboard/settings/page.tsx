import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Switch } from '@/components/ui/switch'

export default function SettingsPage() {
  return (
    <div className='p-6 md:p-8'>
      <PageHeader
        title='설정'
        description='계정 및 프로젝트 설정을 관리하세요.'
      />

      <div className='space-y-6 max-w-2xl'>
        {/* 프로필 설정 */}
        <Card>
          <CardHeader>
            <CardTitle className='text-base'>프로필</CardTitle>
            <CardDescription>이름과 이메일 정보를 수정합니다.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='space-y-2'>
              <Label htmlFor='name'>이름</Label>
              <Input id='name' placeholder='홍길동' defaultValue='홍길동' />
            </div>
            <div className='space-y-2'>
              <Label htmlFor='email'>이메일</Label>
              <Input id='email' type='email' placeholder='hello@example.com' defaultValue='hello@example.com' />
            </div>
            <Button size='sm'>저장</Button>
          </CardContent>
        </Card>

        <Separator />

        {/* 알림 설정 */}
        <Card>
          <CardHeader>
            <CardTitle className='text-base'>알림</CardTitle>
            <CardDescription>이메일 및 푸시 알림 수신 여부를 설정합니다.</CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm font-medium'>이메일 알림</p>
                <p className='text-xs text-muted-foreground'>새 활동 발생 시 이메일 수신</p>
              </div>
              <Switch defaultChecked />
            </div>
            <div className='flex items-center justify-between'>
              <div>
                <p className='text-sm font-medium'>마케팅 메일</p>
                <p className='text-xs text-muted-foreground'>제품 업데이트 및 뉴스레터 수신</p>
              </div>
              <Switch />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
