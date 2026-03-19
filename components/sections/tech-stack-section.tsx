import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const STACK_ITEMS = [
  {
    name: 'Next.js 15',
    description: 'App Router, Server Components, Streaming',
    color: 'bg-black text-white dark:bg-white dark:text-black',
    label: 'Framework',
  },
  {
    name: 'TypeScript',
    description: '엄격한 타입 검사로 안전한 코드 작성',
    color: 'bg-blue-600 text-white',
    label: 'Language',
  },
  {
    name: 'Tailwind CSS v4',
    description: '유틸리티 우선 CSS — 빠르고 일관된 스타일링',
    color: 'bg-cyan-500 text-white',
    label: 'Styling',
  },
  {
    name: 'shadcn/ui',
    description: '접근성 보장된 Radix 기반 컴포넌트',
    color: 'bg-zinc-800 text-white dark:bg-zinc-200 dark:text-black',
    label: 'UI',
  },
  {
    name: 'React Hook Form + Zod',
    description: '타입 안전한 폼 유효성 검증',
    color: 'bg-rose-500 text-white',
    label: 'Form',
  },
  {
    name: 'next-themes',
    description: '시스템 설정 연동 라이트/다크 모드',
    color: 'bg-violet-600 text-white',
    label: 'Theme',
  },
]

/** 홈 페이지 기술 스택 프리뷰 섹션 */
export function TechStackSection() {
  return (
    <section id='tech-stack' className='px-4 py-20'>
      <div className='container mx-auto'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold tracking-tight'>기술 스택</h2>
          <p className='mt-3 text-muted-foreground max-w-lg mx-auto'>
            검증된 최신 기술 조합으로 구성되어 있습니다. 각 기술의 실제 예제를 확인해보세요.
          </p>
        </div>

        <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
          {STACK_ITEMS.map((item) => (
            <div
              key={item.name}
              className='flex items-start gap-4 rounded-xl border bg-card p-5 hover:shadow-md transition-shadow'
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${item.color}`}
              >
                {item.name.slice(0, 2)}
              </div>
              <div className='min-w-0'>
                <div className='flex items-center gap-2 mb-1'>
                  <span className='font-semibold text-sm'>{item.name}</span>
                  <Badge variant='secondary' className='text-xs px-1.5 py-0'>
                    {item.label}
                  </Badge>
                </div>
                <p className='text-xs text-muted-foreground'>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='mt-10 text-center'>
          <Button variant='outline' asChild>
            <Link href='/tech-stack'>
              전체 예제 보기 <ArrowRight className='ml-2 h-4 w-4' />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
