import type { Metadata } from 'next'
import { PageHeader } from '@/components/common/page-header'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  ButtonDemo,
  BadgeDemo,
  AlertDemo,
  TabsDemo,
  ProgressDemo,
  SkeletonDemo,
  SelectSwitchDemo,
  IconsDemo,
  ToastDemo,
  FormDemo,
} from '@/components/sections/tech-stack-demos'

export const metadata: Metadata = {
  title: '기술 스택 예제',
  description: '스타터킷에 포함된 기술 스택의 실제 사용 예제를 확인하세요.',
}

interface DemoCardProps {
  title: string
  description: string
  children: React.ReactNode
}

/** 예제 카드 래퍼 */
function DemoCard({ title, description, children }: DemoCardProps) {
  return (
    <Card>
      <CardHeader className='pb-3'>
        <CardTitle className='text-base'>{title}</CardTitle>
        <CardDescription className='text-xs'>{description}</CardDescription>
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  )
}

export default function TechStackPage() {
  return (
    <div className='container mx-auto px-4 py-12 max-w-4xl'>
      <PageHeader
        title='기술 스택 예제'
        description='스타터킷에 포함된 라이브러리의 실제 동작을 직접 확인하세요.'
      />

      {/* shadcn/ui */}
      <section className='mb-12'>
        <h2 className='text-xl font-semibold mb-4 flex items-center gap-2'>
          <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black text-xs font-bold'>sh</span>
          shadcn/ui 컴포넌트
        </h2>
        <div className='grid gap-4 sm:grid-cols-2'>
          <DemoCard title='Button' description='variant, disabled, loading 상태'>
            <ButtonDemo />
          </DemoCard>
          <DemoCard title='Badge' description='상태 및 카테고리 표시'>
            <BadgeDemo />
          </DemoCard>
          <DemoCard title='Alert' description='성공/오류 알림 메시지'>
            <AlertDemo />
          </DemoCard>
          <DemoCard title='Tabs' description='콘텐츠 탭 전환'>
            <TabsDemo />
          </DemoCard>
          <DemoCard title='Progress' description='진행률 표시 바'>
            <ProgressDemo />
          </DemoCard>
          <DemoCard title='Skeleton' description='로딩 플레이스홀더'>
            <SkeletonDemo />
          </DemoCard>
          <DemoCard title='Select + Switch' description='선택 및 토글 입력'>
            <SelectSwitchDemo />
          </DemoCard>
        </div>
      </section>

      {/* Lucide Icons */}
      <section className='mb-12'>
        <h2 className='text-xl font-semibold mb-4 flex items-center gap-2'>
          <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-orange-500 text-white text-xs font-bold'>✦</span>
          lucide-react 아이콘
        </h2>
        <DemoCard title='아이콘 모음' description='900개 이상의 일관된 SVG 아이콘'>
          <IconsDemo />
        </DemoCard>
      </section>

      {/* Sonner Toast */}
      <section className='mb-12'>
        <h2 className='text-xl font-semibold mb-4 flex items-center gap-2'>
          <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-emerald-600 text-white text-xs font-bold'>So</span>
          Sonner 토스트
        </h2>
        <DemoCard title='Toast 알림' description='기본 / 성공 / 오류 / 액션 버튼'>
          <ToastDemo />
        </DemoCard>
      </section>

      {/* React Hook Form + Zod */}
      <section className='mb-12'>
        <h2 className='text-xl font-semibold mb-4 flex items-center gap-2'>
          <span className='inline-flex h-6 w-6 items-center justify-center rounded bg-rose-500 text-white text-xs font-bold'>Zd</span>
          React Hook Form + Zod
        </h2>
        <DemoCard
          title='폼 유효성 검증'
          description='빈 채로 제출하거나 잘못된 이메일을 입력해 에러 메시지를 확인하세요.'
        >
          <FormDemo />
        </DemoCard>
      </section>
    </div>
  )
}
