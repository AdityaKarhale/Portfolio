import type { ReactNode } from 'react'

interface ChipProps {
  children: ReactNode
  variant?: 'default' | 'accent'
  interactive?: boolean
  className?: string
}

export function Chip({
  children,
  variant = 'default',
  interactive = true,
  className = '',
}: ChipProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium leading-none',
        'transition-all duration-150 ease-out motion-reduce:transition-none',
        interactive
          ? 'hover:-translate-y-0.5 motion-reduce:hover:translate-y-0'
          : '',
        variant === 'accent'
          ? 'border-accent/35 bg-accent/12 text-accent hover:border-accent/55 hover:bg-accent/18'
          : 'border-[var(--glass-border)] bg-bg/50 text-text/90 hover:border-accent/35 hover:bg-accent/8 hover:text-accent',
        className,
      ].join(' ')}
    >
      {children}
    </span>
  )
}
