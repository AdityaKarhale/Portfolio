import { AnimatePresence, motion } from 'framer-motion'
import { Download } from 'lucide-react'
import { useEffect, useRef, type RefObject } from 'react'
import { portfolio, type AppId } from '../../data/portfolio'
import { useAppsStore } from '../../store/useAppsStore'
import { SocialIcon } from '../ui/SocialIcon'

const { profile } = portfolio

interface StartMenuProps {
  isOpen: boolean
  onClose: () => void
  startButtonRef: RefObject<HTMLButtonElement | null>
}

export function StartMenu({ isOpen, onClose, startButtonRef }: StartMenuProps) {
  const apps = useAppsStore((state) => state.apps)
  const openApp = useAppsStore((state) => state.openApp)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!isOpen) return

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node
      if (
        menuRef.current &&
        !menuRef.current.contains(target) &&
        !startButtonRef.current?.contains(target)
      ) {
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        startButtonRef.current?.focus()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen, onClose, startButtonRef])

  const handleLaunchApp = (id: AppId) => {
    openApp(id)
    onClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={menuRef}
          id="start-menu"
          role="dialog"
          aria-label="Start menu"
          initial={{ opacity: 0, scale: 0.96, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 8 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
          style={{ transformOrigin: 'bottom left' }}
          onClick={(event) => event.stopPropagation()}
          className={[
            'absolute bottom-[calc(100%+0.75rem)] left-0 w-full sm:w-[360px]',
            'rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)]',
            'p-4 shadow-[var(--glass-shadow)] backdrop-blur-xl',
          ].join(' ')}
        >
          {/* Profile header */}
          <div className="flex items-center gap-3 border-b border-border/70 pb-3.5">
            <div
              aria-hidden="true"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/35 bg-accent/15 font-mono text-sm font-semibold text-accent"
            >
              {profile.initials}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold text-text">
                {profile.name}
              </h2>
              <p className="truncate font-mono text-[11px] text-text-muted">
                {profile.subtitle}
              </p>
            </div>
          </div>

          {/* Pinned applications */}
          <div className="py-3.5">
            <p className="mb-2.5 px-1 font-mono text-[11px] font-medium uppercase tracking-wider text-text-muted">
              Pinned
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {apps.map((app) => {
                const Icon = app.icon
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleLaunchApp(app.id)}
                    aria-label={`Open ${app.title}`}
                    className={[
                      'group flex flex-col items-center gap-1.5 rounded-xl p-2.5 text-center',
                      'transition-colors duration-150 hover:bg-text/5',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    ].join(' ')}
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] text-text transition-colors duration-150 group-hover:border-accent/40 group-hover:text-accent">
                      <Icon className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
                    </span>
                    <span className="w-full truncate text-[11px] font-medium text-text">
                      {app.title}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Footer: social links + resume download */}
          <div className="flex items-center justify-between gap-2 border-t border-border/70 pt-3">
            <div className="flex items-center gap-1" aria-label="Social links">
              {profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                  className={[
                    'flex h-8 w-8 items-center justify-center rounded-lg text-text-muted',
                    'transition-colors duration-150 hover:bg-text/5 hover:text-accent',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  ].join(' ')}
                >
                  <SocialIcon id={link.id} />
                </a>
              ))}
            </div>

            <a
              href={profile.resumeUrl}
              download={profile.resumeFilename}
              aria-label="Download Resume PDF"
              className={[
                'inline-flex items-center gap-1.5 rounded-xl border border-accent/35 bg-accent/12 px-3 py-1.5',
                'text-xs font-medium text-accent transition-colors duration-150',
                'hover:bg-accent/20',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              ].join(' ')}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
