import { motion } from 'framer-motion'
import { Search } from 'lucide-react'
import { TOP_BAR_APPS } from '../../data/portfolio'
import { profile } from '../../data/profile'
import { useAppsStore } from '../../store/useAppsStore'
import { Z_INDEX } from '../../styles/zIndex'
import { Clock } from './Clock'
import { ThemeToggle } from './ThemeToggle'

interface TopBarProps {
  onOpenCommandPalette: () => void
}

export function TopBar({ onOpenCommandPalette }: TopBarProps) {
  const openApp = useAppsStore((state) => state.openApp)

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
      onClick={(event) => event.stopPropagation()}
      onContextMenu={(event) => event.stopPropagation()}
      style={{ zIndex: Z_INDEX.TOP_BAR }}
      className={[
        'relative flex h-9 w-full shrink-0 items-center justify-between px-3 sm:px-5',
        'border-b border-[var(--glass-border)] bg-[var(--glass-surface)] backdrop-blur-xl',
      ].join(' ')}
    >
      {/* Left: brand + desktop quick links */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-accent/35 bg-accent/15 font-mono text-xs font-semibold text-accent"
          >
            {profile.initials}
          </span>
          <span className="hidden sm:inline text-xs font-medium tracking-tight text-text">
            {profile.name}
          </span>
        </div>

        <nav aria-label="Primary quick links" className="hidden lg:flex items-center gap-1">
          {TOP_BAR_APPS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => openApp(item.id)}
              aria-label={`Open ${item.label}`}
              className="rounded-md px-2 py-1 text-xs text-text-muted transition-colors duration-150 hover:bg-text/6 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Right: Search pill + Theme toggle + Clock */}
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onOpenCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          className={[
            'hidden sm:inline-flex items-center gap-2 rounded-full border border-[var(--glass-border)]',
            'bg-[var(--glass-tile)] px-2.5 py-1 text-[11px] text-text-muted',
            'transition-colors duration-150 hover:border-accent/35 hover:text-text',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          ].join(' ')}
        >
          <Search className="h-3 w-3" aria-hidden="true" />
          <span>Search...</span>
          <kbd className="rounded bg-text/8 px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
            Ctrl K
          </kbd>
        </button>

        <ThemeToggle />

        <div className="hidden sm:block h-3.5 w-px bg-border/80" aria-hidden="true" />

        <Clock />
      </div>
    </motion.header>
  )
}
