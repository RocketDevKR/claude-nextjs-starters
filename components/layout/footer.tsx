import Link from 'next/link'
import { Logo } from '@/components/common/logo'
import { FOOTER_LINKS, SITE_CONFIG } from '@/lib/constants'
import { Separator } from '@/components/ui/separator'

/** 사이트 푸터 */
export function Footer() {
  return (
    <footer className='border-t bg-muted/40'>
      <div className='container mx-auto px-4 py-10'>
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-6'>
          <div className='space-y-2'>
            <Logo />
            <p className='text-sm text-muted-foreground max-w-xs'>
              {SITE_CONFIG.description}
            </p>
          </div>
          <nav className='flex flex-wrap gap-4'>
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className='text-sm text-muted-foreground hover:text-foreground transition-colors'
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <Separator className='my-6' />
        <p className='text-xs text-muted-foreground text-center'>
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
