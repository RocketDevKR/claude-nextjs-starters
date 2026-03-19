import {
  Zap,
  Layers,
  Moon,
  CheckCircle,
  Paintbrush,
  Monitor,
  type LucideIcon,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { FEATURES } from '@/lib/constants'

const iconMap: Record<string, LucideIcon> = {
  Zap,
  Layers,
  Moon,
  CheckCircle,
  Paintbrush,
  Monitor,
}

/** 기능 소개 그리드 섹션 */
export function FeaturesSection() {
  return (
    <section id='features' className='px-4 py-20 bg-muted/30'>
      <div className='container mx-auto'>
        <div className='text-center mb-12'>
          <h2 className='text-3xl font-bold tracking-tight'>
            개발 속도를 높이는 기능들
          </h2>
          <p className='mt-3 text-muted-foreground max-w-lg mx-auto'>
            검증된 라이브러리와 구조로 반복 작업 없이 핵심 기능 개발에 집중하세요.
          </p>
        </div>

        <div className='grid gap-6 sm:grid-cols-2 lg:grid-cols-3'>
          {FEATURES.map((feature) => {
            const Icon = iconMap[feature.icon] ?? Zap
            return (
              <Card key={feature.title} className='border bg-card hover:shadow-md transition-shadow'>
                <CardHeader>
                  <div className='mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10'>
                    <Icon className='h-5 w-5 text-primary' />
                  </div>
                  <CardTitle className='text-base'>{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </CardHeader>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
