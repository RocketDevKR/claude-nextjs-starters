interface PageHeaderProps {
  title: string
  description?: string
}

/** 페이지 상단 제목 + 설명 섹션 */
export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className='mb-8'>
      <h1 className='text-3xl font-bold tracking-tight'>{title}</h1>
      {description && (
        <p className='mt-2 text-muted-foreground'>{description}</p>
      )}
    </div>
  )
}
