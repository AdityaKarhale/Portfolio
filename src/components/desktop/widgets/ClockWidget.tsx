import { useEffect, useState, type RefObject } from 'react'
import { DraggableWidget } from './DraggableWidget'

interface ClockWidgetProps {
  constraintsRef: RefObject<HTMLDivElement | null>
  isDraggable: boolean
  delay?: number
}

export function ClockWidget({ constraintsRef, isDraggable, delay }: ClockWidgetProps) {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    let timerId: number | undefined

    const scheduleNextTick = () => {
      const current = new Date()
      setNow(current)
      const msUntilNextMinute =
        (60 - current.getSeconds()) * 1000 - current.getMilliseconds()
      timerId = window.setTimeout(scheduleNextTick, Math.max(msUntilNextMinute, 250))
    }

    const initial = new Date()
    const msInitial = (60 - initial.getSeconds()) * 1000 - initial.getMilliseconds()
    timerId = window.setTimeout(scheduleNextTick, Math.max(msInitial, 250))

    return () => {
      if (timerId !== undefined) {
        window.clearTimeout(timerId)
      }
    }
  }, [])

  const timeString = now.toLocaleTimeString(undefined, {
    hour: 'numeric',
    minute: '2-digit',
  })

  const dateString = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  })

  return (
    <DraggableWidget
      constraintsRef={constraintsRef}
      isDraggable={isDraggable}
      delay={delay}
      ariaLabel="Clock and date widget"
    >
      <div className="flex items-baseline justify-between gap-2">
        <time
          dateTime={now.toISOString()}
          className="font-mono text-2xl font-light tracking-tight text-text tabular-nums"
        >
          {timeString}
        </time>
        <span className="font-mono text-[10px] uppercase tracking-widest text-text-muted">
          Local Time
        </span>
      </div>
      <p className="mt-1 text-xs text-text-muted">{dateString}</p>
    </DraggableWidget>
  )
}
