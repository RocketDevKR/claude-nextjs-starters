'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  BarChart2,
  Users,
  Settings,
  type LucideIcon,
} from 'lucide-react'
import { Logo } from '@/components/common/logo'
import { ThemeToggle } from '@/components/common/theme-toggle'
import { SIDEBAR_LINKS } from '@/lib/constants'
import { cn } from '@/lib/utils'

const iconMap: Record<string, LucideIcon> = {
  LayoutDashboard,
  BarChart2,
  Users,
  Settings,
}

/** 대시보드 사이드바 — usePathname으로 활성 링크 강조 */
export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className='hidden md:flex flex-col w-60 border-r bg-sidebar h-screen sticky top-0'>
      <div className='flex h-16 items-center px-4 border-b'>
        <Logo />
      </div>
      <nav className='flex-1 overflow-y-auto p-3 space-y-1'>
        {SIDEBAR_LINKS.map((link) => {
          const Icon = iconMap[link.icon] ?? LayoutDashboard
          const isActive = pathname === link.href

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              )}
            >
              <Icon className='h-4 w-4 shrink-0' />
              {link.label}
            </Link>
          )
        })}
      </nav>
      <div className='p-3 border-t flex items-center justify-between'>
        <span className='text-xs text-muted-foreground'>v0.1.0</span>
        <ThemeToggle />
      </div>
    </aside>
  )
}
