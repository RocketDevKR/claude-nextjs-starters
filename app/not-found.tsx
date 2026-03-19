import Link from 'next/link'
import { Button } from '@/components/ui/button'

/** 404 페이지 */
export default function NotFound() {
  return (
    <div className='flex min-h-screen flex-col items-center justify-center text-center px-4'>
      <h1 className='text-8xl font-extrabold text-muted-foreground/30'>404</h1>
      <h2 className='mt-4 text-2xl font-bold'>페이지를 찾을 수 없습니다</h2>
      <p className='mt-2 text-muted-foreground'>
        요청하신 페이지가 존재하지 않거나 이동되었습니다.
      </p>
      <Button className='mt-8' asChild>
        <Link href='/'>홈으로 돌아가기</Link>
      </Button>
    </div>
  )
}
