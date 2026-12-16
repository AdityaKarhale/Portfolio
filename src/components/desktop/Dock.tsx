import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { MoreHorizontal } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { MOBILE_DOCK_APP_IDS } from '../../data/portfolio'
import { profile } from '../../data/profile'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useAppsStore, type AppDefinition } from '../../store/useAppsStore'
import { StartMenu } from './StartMenu'

interface DockItemProps {
  app: AppDefinition
  isOpen: boolean
  mouseX: MotionValue<number>
  magnifyEnabled: boolean
  onOpen: () => void
}

function DockAppButton({
  app,
  isOpen,
  mouseX,
  magnifyEnabled,
  onOpen,
}: DockItemProps) {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const Icon = app.icon

  const distance = useTransform(mouseX, (val) => {
    const bounds = buttonRef.current?.getBoundingClientRect()
    if (!bounds || !Number.isFinite(val)) return 160
    return val - (bounds.left + bounds.width / 2)
  })

  const rawScale = useTransform(distance, [-110, 0, 110], [1, 1.28, 1])
  const scale = useSpring(rawScale, { mass: 0.12, stiffness: 260, damping: 20 })

  return (
    <div className="relative flex flex-col items-center">
      <motion.button
        ref={buttonRef}
        type="button"
        onClick={onOpen}
        aria-label={`Open ${app.title}`}
        style={magnifyEnabled ? { scale, transformOrigin: 'bottom center' } : undefined}
        className={[
          'group relative flex h-10 w-10 items-center justify-center rounded-xl border',
          'border-[var(--glass-border)] bg-[var(--glass-tile)] text-text',
          'transition-colors duration-150 hover:border-accent/45 hover:bg-[var(--glass-tile-hover)] hover:text-accent',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
        ].join(' ')}
      >
        <Icon className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />

        {/* Hover / focus tooltip */}
        <span
          role="tooltip"
          className={[
            'pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap',
            'rounded-lg border border-[var(--glass-border)] bg-[var(--glass-surface)] px-2 py-0.5',
            'font-mono text-[10px] font-medium text-text shadow-sm backdrop-blur-md',
            'opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100',
          ].join(' ')}
        >
          {app.title}
        </span>
      </motion.button>

      {/* Active indicator dot */}
      <span
        aria-hidden="true"
        className={[
          'mt-1 h-1 w-1 rounded-full transition-opacity duration-150',
          isOpen ? 'bg-accent opacity-100' : 'opacity-0',
        ].join(' ')}
      />
    </div>
  )
}

export function Dock() {
  const apps = useAppsStore((state) => state.apps)
  const runningApps = useAppsStore((state) => state.runningApps)
  const openApp = useAppsStore((state) => state.openApp)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false)
  const desktopStartBtnRef = useRef<HTMLButtonElement>(null)
  const mobileMoreBtnRef = useRef<HTMLButtonElement>(null)
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY)

  const handleCloseStartMenu = useCallback(() => {
    setIsStartMenuOpen(false)
  }, [])

  const mobileApps = MOBILE_DOCK_APP_IDS.map((id) =>
    apps.find((app) => app.id === id),
  ).filter((app): app is AppDefinition => Boolean(app))

  const isSmallScreen = !useMediaQuery('(min-width: 640px)')
  const activeStartTriggerRef = isSmallScreen ? mobileMoreBtnRef : desktopStartBtnRef

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-3 z-40 flex justify-center px-3">
      <div className="pointer-events-auto relative w-full sm:w-auto">
        <StartMenu
          isOpen={isStartMenuOpen}
          onClose={handleCloseStartMenu}
          startButtonRef={activeStartTriggerRef}
        />

        {/* Desktop & Tablet Dock (>= 640px) */}
        <motion.nav
          aria-label="Application dock"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: 0.28, ease: 'easeOut' }}
          onMouseMove={(event) => mouseX.set(event.clientX)}
          onMouseLeave={() => mouseX.set(Number.POSITIVE_INFINITY)}
          onClick={(event) => event.stopPropagation()}
          onContextMenu={(event) => event.stopPropagation()}
          className={[
            'hidden sm:flex items-center gap-2 rounded-2xl border border-[var(--glass-border)]',
            'bg-[var(--glass-surface)] px-2.5 pt-2 pb-1 shadow-[var(--glass-shadow)] backdrop-blur-xl',
          ].join(' ')}
        >
          {/* Start button */}
          <div className="flex flex-col items-center">
            <button
              ref={desktopStartBtnRef}
              type="button"
              onClick={() => setIsStartMenuOpen((prev) => !prev)}
              aria-label="Toggle start menu"
              aria-expanded={isStartMenuOpen}
              aria-controls="start-menu"
              title="Start"
              className={[
                'flex h-10 w-10 items-center justify-center rounded-xl border font-mono text-sm font-semibold',
                'transition-all duration-150 ease-out',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                isStartMenuOpen
                  ? 'border-accent/60 bg-accent/18 text-accent'
                  : 'border-[var(--glass-border)] bg-[var(--glass-tile)] text-text hover:border-accent/40 hover:text-accent',
              ].join(' ')}
            >
              {profile.initials}
            </button>
            <span className="mt-1 h-1 w-1" aria-hidden="true" />
          </div>

          <div className="mb-1.5 h-6 w-px bg-border/80" aria-hidden="true" />

          {/* Six app icons with hover magnification */}
          <div className="flex items-end gap-2">
            {apps.map((app) => (
              <DockAppButton
                key={app.id}
                app={app}
                isOpen={runningApps.includes(app.id)}
                mouseX={mouseX}
                magnifyEnabled={!prefersReducedMotion}
                onOpen={() => openApp(app.id)}
              />
            ))}
          </div>
        </motion.nav>

        {/* Mobile Bottom Bar (< 640px) */}
        <motion.nav
          aria-label="Mobile navigation dock"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: 0.28, ease: 'easeOut' }}
          onClick={(event) => event.stopPropagation()}
          className={[
            'flex sm:hidden w-full items-center justify-around rounded-2xl border border-[var(--glass-border)]',
            'bg-[var(--glass-surface)] px-2 py-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl',
          ].join(' ')}
        >
          {mobileApps.map((app) => {
            const Icon = app.icon
            const isOpen = runningApps.includes(app.id)
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => openApp(app.id)}
                aria-label={`Open ${app.title}`}
                className="flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 text-text-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <Icon className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
                <span className="text-[10px] font-medium leading-none text-text">
                  {app.title === 'About Me' ? 'About' : app.title}
                </span>
                {isOpen && <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />}
              </button>
            )
          })}

          <button
            ref={mobileMoreBtnRef}
            type="button"
            onClick={() => setIsStartMenuOpen((prev) => !prev)}
            aria-label="More options"
            aria-expanded={isStartMenuOpen}
            aria-controls="start-menu"
            className={[
              'flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
              isStartMenuOpen ? 'text-accent' : 'text-text-muted hover:text-accent',
            ].join(' ')}
          >
            <MoreHorizontal className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
            <span className="text-[10px] font-medium leading-none text-text">More</span>
          </button>
        </motion.nav>
      </div>
    </div>
  )
}
