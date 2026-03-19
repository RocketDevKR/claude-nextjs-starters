'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/common/logo'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { MobileNav } from '@/components/layout/mobile-nav'
import { Button } from '@/components/ui/button'
import { NAV_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

/** sticky 헤더 — 스크롤 시 backdrop-blur 적용, 데스크탑/모바일 분기 */
export function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b transition-all duration-200',
        scrolled
          ? 'bg-background/80 backdrop-blur-md border-border'
          : 'bg-background border-transparent'
      )}
    >
      <div className='container mx-auto flex h-16 items-center justify-between px-4'>
        <div className='flex items-center gap-4'>
          <MobileNav />
          <Logo />
        </div>

        {/* 데스크탑 네비게이션 */}
        <nav className='hidden md:flex items-center gap-1'>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className='rounded-md px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors'
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className='flex items-center gap-2'>
          <ThemeToggle />
          <Button size='sm' asChild>
            <Link href='/dashboard'>시작하기</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
