import type { ReactNode } from 'react'

export interface WindowProps {
  title: string
  children?: ReactNode
}

/** Placeholder draggable window shell component. */
export function Window({ title, children }: WindowProps) {
  return (
    <section aria-label={title}>
      {children}
    </section>
  )
}
