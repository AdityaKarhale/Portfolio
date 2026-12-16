import { ArrowLeft, Maximize2, Minimize2, Minus, X, type LucideIcon } from 'lucide-react'
import type { PointerEvent } from 'react'

interface WindowTitleBarProps {
  title: string
  icon: LucideIcon
  isFocused: boolean
  isMaximized: boolean
  isMobile: boolean
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onDoubleClick: () => void
  onMinimize: () => void
  onToggleMaximize: () => void
  onClose: () => void
}

export function WindowTitleBar({
  title,
  icon: Icon,
  isFocused,
  isMaximized,
  isMobile,
  onPointerDown,
  onDoubleClick,
  onMinimize,
  onToggleMaximize,
  onClose,
}: WindowTitleBarProps) {
  return (
    <header
      onPointerDown={onPointerDown}
      onDoubleClick={(event) => {
        if (isMobile) return
        if ((event.target as HTMLElement).closest('button')) return
        onDoubleClick()
      }}
      style={{ touchAction: 'none' }}
      className={[
        'flex h-10 shrink-0 items-center justify-between gap-2 border-b border-border/70 px-3 select-none',
        !isMobile && !isMaximized ? 'cursor-grab active:cursor-grabbing' : '',
        isFocused ? 'bg-text/[0.03]' : 'bg-transparent',
      ].join(' ')}
    >
      <div className="flex min-w-0 items-center gap-2">
        {isMobile && (
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-text/8 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        <span
          className={[
            'flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border/70 bg-bg/40',
            isFocused ? 'text-accent' : 'text-text-muted',
          ].join(' ')}
        >
          <Icon className="h-3.5 w-3.5 stroke-[1.75]" aria-hidden="true" />
        </span>

        <h2
          className={[
            'truncate font-mono text-xs font-medium tracking-tight',
            isFocused ? 'text-text' : 'text-text-muted',
          ].join(' ')}
        >
          {title}
        </h2>
      </div>

      {!isMobile && (
        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={onMinimize}
            aria-label={`Minimize ${title}`}
            title="Minimize"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition-colors duration-150 hover:bg-text/8 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Minus className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleMaximize}
            aria-label={isMaximized ? `Restore ${title}` : `Maximize ${title}`}
            title={isMaximized ? 'Restore' : 'Maximize'}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition-colors duration-150 hover:bg-text/8 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {isMaximized ? (
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            title="Close"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition-colors duration-150 hover:bg-red-500/15 hover:text-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </header>
  )
}
