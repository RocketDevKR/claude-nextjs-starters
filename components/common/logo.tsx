import Link from 'next/link'
import { Zap } from 'lucide-react'
import { SITE_CONFIG } from '@/lib/constants'

/** 사이트 로고 컴포넌트 */
export function Logo() {
  return (
    <Link href='/' className='flex items-center gap-2 font-bold text-lg'>
      <Zap className='h-5 w-5 text-primary' />
      <span>{SITE_CONFIG.name}</span>
    </Link>
  )
}
