import Link from 'next/link'
import { ArrowRight, Github } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

/** 랜딩 페이지 히어로 섹션 */
export function HeroSection() {
  return (
    <section className='relative flex flex-col items-center justify-center text-center px-4 py-28 md:py-40 overflow-hidden'>
      {/* 배경 그라디언트 */}
      <div
        aria-hidden
        className='pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-primary/5 via-transparent to-transparent'
      />

      <Badge variant='secondary' className='mb-6'>
        🚀 Next.js 15 기반 스타터킷
      </Badge>

      <h1 className='max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl'>
        웹 프로젝트를{' '}
        <span className='text-primary'>더 빠르게</span>{' '}
        시작하세요
      </h1>

      <p className='mt-6 max-w-xl text-lg text-muted-foreground'>
        Next.js, TypeScript, Tailwind CSS, shadcn/ui로 구성된 모던 스타터킷.
        설정은 최소화하고 개발에 집중하세요.
      </p>

      <div className='mt-10 flex flex-wrap justify-center gap-4'>
        <Button size='lg' asChild>
          <Link href='/dashboard'>
            대시보드 보기 <ArrowRight className='ml-2 h-4 w-4' />
          </Link>
        </Button>
        <Button size='lg' variant='outline' asChild>
          <Link href='https://github.com' target='_blank' rel='noopener noreferrer'>
            <Github className='mr-2 h-4 w-4' /> GitHub
          </Link>
        </Button>
      </div>
    </section>
  )
}
