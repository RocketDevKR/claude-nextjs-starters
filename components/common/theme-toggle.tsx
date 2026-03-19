'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from '@/components/ui/button'

/** 다크/라이트 모드 토글 버튼 — SSR 하이드레이션 불일치 방지를 위해 mounted 처리 */
export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <Button variant='ghost' size='icon' className='h-9 w-9' aria-label='테마 전환' />
  }

  return (
    <Button
      variant='ghost'
      size='icon'
      className='h-9 w-9'
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      aria-label='테마 전환'
    >
      {theme === 'dark' ? <Sun className='h-4 w-4' /> : <Moon className='h-4 w-4' />}
    </Button>
  )
}
