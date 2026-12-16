import { useEffect, useState } from 'react'

export function Clock() {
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
    month: 'short',
    day: 'numeric',
  })

  return (
    <time
      dateTime={now.toISOString()}
      aria-label={`Current time ${timeString}, ${dateString}`}
      className="hidden sm:flex shrink-0 items-center gap-1.5 font-mono text-[11px] tabular-nums"
    >
      <span className="text-text-muted">{dateString}</span>
      <span className="font-medium text-text">{timeString}</span>
    </time>
  )
}
