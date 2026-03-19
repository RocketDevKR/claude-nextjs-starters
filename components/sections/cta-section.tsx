import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** 랜딩 페이지 하단 Call-to-Action 섹션 */
export function CtaSection() {
  return (
    <section className='px-4 py-24'>
      <div className='container mx-auto text-center'>
        <h2 className='text-3xl font-bold tracking-tight md:text-4xl'>
          지금 바로 시작할 준비가 되셨나요?
        </h2>
        <p className='mt-4 text-muted-foreground max-w-md mx-auto'>
          복잡한 초기 설정 없이 바로 프로젝트를 시작하세요.
        </p>
        <div className='mt-8 flex flex-wrap justify-center gap-4'>
          <Button size='lg' asChild>
            <Link href='/dashboard'>
              대시보드 둘러보기 <ArrowRight className='ml-2 h-4 w-4' />
            </Link>
          </Button>
          <Button size='lg' variant='outline' asChild>
            <Link href='/#features'>기능 살펴보기</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
