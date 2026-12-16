import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: string
  subtitle?: string
  rightSlot?: ReactNode
  as?: 'h2' | 'h3'
}

export function SectionHeading({
  title,
  subtitle,
  rightSlot,
  as = 'h3',
}: SectionHeadingProps) {
  const Heading = as

  return (
    <div className="mb-3 flex items-baseline justify-between gap-3">
      <div>
        <Heading className="text-sm font-semibold tracking-tight text-text">
          {title}
        </Heading>
        {subtitle && (
          <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>
        )}
      </div>
      {rightSlot}
    </div>
  )
}
