import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode, RefObject } from 'react'

interface DraggableWidgetProps {
  children: ReactNode
  constraintsRef: RefObject<HTMLDivElement | null>
  isDraggable: boolean
  delay?: number
  className?: string
  ariaLabel: string
}

export function DraggableWidget({
  children,
  constraintsRef,
  isDraggable,
  delay = 0.08,
  className = '',
  ariaLabel,
}: DraggableWidgetProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.section
      aria-label={ariaLabel}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay, ease: 'easeOut' }}
      drag={isDraggable}
      dragConstraints={constraintsRef}
      dragElastic={0.05}
      dragMomentum={false}
      whileDrag={
        isDraggable
          ? {
              scale: 1.02,
              zIndex: 35,
              boxShadow: '0 22px 44px -14px rgba(0, 0, 0, 0.45)',
            }
          : undefined
      }
      onClick={(event) => event.stopPropagation()}
      onContextMenu={(event) => event.stopPropagation()}
      className={[
        'rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)]',
        'p-3.5 shadow-[var(--glass-shadow)] backdrop-blur-xl',
        'transition-colors duration-150 hover:border-accent/30',
        isDraggable ? 'cursor-grab active:cursor-grabbing' : '',
        className,
      ].join(' ')}
    >
      {children}
    </motion.section>
  )
}
