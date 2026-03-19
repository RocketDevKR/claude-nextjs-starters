'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import {
  Home, Star, Bell, Search, Heart, Settings,
  ChevronRight, Loader2, Check, X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Switch } from '@/components/ui/switch'
import { Skeleton } from '@/components/ui/skeleton'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

/* ------------------------------------------------------------------ */
/* shadcn/ui 컴포넌트 데모                                              */
/* ------------------------------------------------------------------ */

/** 버튼 variant 데모 */
export function ButtonDemo() {
  return (
    <div className='flex flex-wrap gap-3'>
      <Button>Primary</Button>
      <Button variant='secondary'>Secondary</Button>
      <Button variant='outline'>Outline</Button>
      <Button variant='ghost'>Ghost</Button>
      <Button variant='destructive'>Destructive</Button>
      <Button disabled>
        <Loader2 className='mr-2 h-4 w-4 animate-spin' />
        Loading
      </Button>
    </div>
  )
}

/** 배지 variant 데모 */
export function BadgeDemo() {
  return (
    <div className='flex flex-wrap gap-2'>
      <Badge>Default</Badge>
      <Badge variant='secondary'>Secondary</Badge>
      <Badge variant='outline'>Outline</Badge>
      <Badge variant='destructive'>Destructive</Badge>
    </div>
  )
}

/** Alert 데모 */
export function AlertDemo() {
  return (
    <div className='space-y-3'>
      <Alert>
        <Check className='h-4 w-4' />
        <AlertTitle>성공</AlertTitle>
        <AlertDescription>변경 사항이 저장되었습니다.</AlertDescription>
      </Alert>
      <Alert variant='destructive'>
        <X className='h-4 w-4' />
        <AlertTitle>오류</AlertTitle>
        <AlertDescription>요청을 처리하는 중 문제가 발생했습니다.</AlertDescription>
      </Alert>
    </div>
  )
}

/** Tabs 데모 */
export function TabsDemo() {
  return (
    <Tabs defaultValue='overview'>
      <TabsList>
        <TabsTrigger value='overview'>개요</TabsTrigger>
        <TabsTrigger value='analytics'>분석</TabsTrigger>
        <TabsTrigger value='settings'>설정</TabsTrigger>
      </TabsList>
      <TabsContent value='overview' className='mt-4 text-sm text-muted-foreground'>
        프로젝트 전체 현황을 확인합니다.
      </TabsContent>
      <TabsContent value='analytics' className='mt-4 text-sm text-muted-foreground'>
        방문자 및 전환율 데이터를 분석합니다.
      </TabsContent>
      <TabsContent value='settings' className='mt-4 text-sm text-muted-foreground'>
        프로젝트 설정을 관리합니다.
      </TabsContent>
    </Tabs>
  )
}

/** Progress 데모 */
export function ProgressDemo() {
  const [value, setValue] = useState(40)

  return (
    <div className='space-y-4'>
      <Progress value={value} />
      <div className='flex gap-2'>
        <Button size='sm' variant='outline' onClick={() => setValue((v) => Math.max(0, v - 10))}>
          -10
        </Button>
        <Button size='sm' variant='outline' onClick={() => setValue((v) => Math.min(100, v + 10))}>
          +10
        </Button>
        <span className='ml-2 text-sm text-muted-foreground self-center'>{value}%</span>
      </div>
    </div>
  )
}

/** Skeleton 데모 */
export function SkeletonDemo() {
  const [loading, setLoading] = useState(true)

  return (
    <div className='space-y-4'>
      <Button size='sm' variant='outline' onClick={() => setLoading((v) => !v)}>
        {loading ? '콘텐츠 표시' : '로딩 상태로'}
      </Button>
      {loading ? (
        <div className='space-y-2'>
          <Skeleton className='h-4 w-3/4' />
          <Skeleton className='h-4 w-1/2' />
          <Skeleton className='h-4 w-5/6' />
        </div>
      ) : (
        <div className='space-y-2 text-sm'>
          <p>콘텐츠가 로드되었습니다.</p>
          <p className='text-muted-foreground'>데이터를 정상적으로 불러왔습니다.</p>
          <p className='text-muted-foreground'>총 3개의 항목이 있습니다.</p>
        </div>
      )}
    </div>
  )
}

/** Select + Switch 데모 */
export function SelectSwitchDemo() {
  const [notifications, setNotifications] = useState(true)

  return (
    <div className='space-y-4'>
      <div className='space-y-2'>
        <Label>역할 선택</Label>
        <Select defaultValue='viewer'>
          <SelectTrigger className='w-48'>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value='admin'>관리자</SelectItem>
            <SelectItem value='editor'>에디터</SelectItem>
            <SelectItem value='viewer'>뷰어</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className='flex items-center gap-3'>
        <Switch checked={notifications} onCheckedChange={setNotifications} id='notif' />
        <Label htmlFor='notif'>알림 {notifications ? '켜짐' : '꺼짐'}</Label>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* 아이콘 데모                                                          */
/* ------------------------------------------------------------------ */

const DEMO_ICONS = [Home, Star, Bell, Search, Heart, Settings, ChevronRight, Check, X, Loader2]

/** Lucide 아이콘 그리드 데모 */
export function IconsDemo() {
  return (
    <div className='flex flex-wrap gap-3'>
      {DEMO_ICONS.map((Icon, i) => (
        <div
          key={i}
          className='flex h-10 w-10 items-center justify-center rounded-lg border bg-muted hover:bg-accent transition-colors'
        >
          <Icon className='h-5 w-5' />
        </div>
      ))}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Toast 데모                                                           */
/* ------------------------------------------------------------------ */

/** Sonner 토스트 데모 */
export function ToastDemo() {
  return (
    <div className='flex flex-wrap gap-3'>
      <Button variant='outline' onClick={() => toast('기본 알림 메시지입니다.')}>
        기본
      </Button>
      <Button variant='outline' onClick={() => toast.success('저장이 완료되었습니다.')}>
        성공
      </Button>
      <Button variant='outline' onClick={() => toast.error('오류가 발생했습니다.')}>
        오류
      </Button>
      <Button
        variant='outline'
        onClick={() =>
          toast('파일을 삭제합니다.', {
            action: { label: '취소', onClick: () => toast('취소되었습니다.') },
          })
        }
      >
        액션
      </Button>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* React Hook Form + Zod 데모                                          */
/* ------------------------------------------------------------------ */

const signUpSchema = z.object({
  name: z.string().min(2, '이름은 2자 이상이어야 합니다.'),
  email: z.string().email('올바른 이메일 형식을 입력하세요.'),
  message: z.string().min(10, '메시지는 10자 이상이어야 합니다.'),
})

type SignUpValues = z.infer<typeof signUpSchema>

/** React Hook Form + Zod 유효성 검증 데모 */
export function FormDemo() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignUpValues>({ resolver: zodResolver(signUpSchema) })

  /** 폼 제출 처리 */
  const onSubmit = async (data: SignUpValues) => {
    await new Promise((r) => setTimeout(r, 800))
    toast.success(`${data.name}님, 메시지가 전송되었습니다!`)
    reset()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='space-y-4 max-w-sm'>
      <div className='space-y-1.5'>
        <Label htmlFor='name'>이름</Label>
        <Input id='name' placeholder='홍길동' {...register('name')} />
        {errors.name && <p className='text-xs text-destructive'>{errors.name.message}</p>}
      </div>

      <div className='space-y-1.5'>
        <Label htmlFor='email'>이메일</Label>
        <Input id='email' type='email' placeholder='hello@example.com' {...register('email')} />
        {errors.email && <p className='text-xs text-destructive'>{errors.email.message}</p>}
      </div>

      <div className='space-y-1.5'>
        <Label htmlFor='message'>메시지</Label>
        <Textarea id='message' placeholder='문의 내용을 입력하세요...' rows={3} {...register('message')} />
        {errors.message && <p className='text-xs text-destructive'>{errors.message.message}</p>}
      </div>

      <Button type='submit' disabled={isSubmitting} className='w-full'>
        {isSubmitting && <Loader2 className='mr-2 h-4 w-4 animate-spin' />}
        {isSubmitting ? '전송 중...' : '전송'}
      </Button>
    </form>
  )
}
