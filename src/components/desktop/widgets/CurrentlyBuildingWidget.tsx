import { motion, useReducedMotion } from 'framer-motion'
import type { RefObject } from 'react'
import { portfolio } from '../../../data/portfolio'
import { DraggableWidget } from './DraggableWidget'

interface CurrentlyBuildingWidgetProps {
  constraintsRef: RefObject<HTMLDivElement | null>
  isDraggable: boolean
  delay?: number
}

export function CurrentlyBuildingWidget({
  constraintsRef,
  isDraggable,
  delay,
}: CurrentlyBuildingWidgetProps) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <DraggableWidget
      constraintsRef={constraintsRef}
      isDraggable={isDraggable}
      delay={delay}
      ariaLabel="Currently building widget"
    >
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-tight text-text">
          Currently Building
        </h2>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-accent">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          in progress
        </span>
      </div>

      <ul className="space-y-2">
        {portfolio.currentlyBuilding.map((item, idx) => (
          <li key={item} className="space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="truncate text-[11px] font-medium text-text/90">
                {item}
              </span>
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80 animate-pulse motion-reduce:animate-none"
                aria-hidden="true"
              />
            </div>
            <div
              aria-hidden="true"
              className="relative h-1 w-full overflow-hidden rounded-full bg-text/8"
            >
              <motion.div
                className="h-full w-1/3 rounded-full bg-gradient-to-r from-transparent via-accent/70 to-transparent"
                initial={prefersReducedMotion ? { x: '75%' } : { x: '-100%' }}
                animate={prefersReducedMotion ? { x: '75%' } : { x: '300%' }}
                transition={
                  prefersReducedMotion
                    ? undefined
                    : {
                        duration: 2.6,
                        repeat: Number.POSITIVE_INFINITY,
                        ease: 'easeInOut',
                        delay: idx * 0.35,
                      }
                }
              />
            </div>
          </li>
        ))}
      </ul>
    </DraggableWidget>
  )
}
