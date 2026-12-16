import type { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  highlighted?: boolean
}

export function Card({ children, className = '', highlighted = false }: CardProps) {
  return (
    <div
      className={[
        'rounded-2xl border p-4 backdrop-blur-md transition-colors duration-150',
        highlighted
          ? 'border-accent/35 bg-accent/[0.06]'
          : 'border-[var(--glass-border)] bg-[var(--glass-tile)]',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}
