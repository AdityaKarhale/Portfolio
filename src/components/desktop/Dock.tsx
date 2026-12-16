import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { MoreHorizontal } from 'lucide-react'
import { useRef } from 'react'
import { MOBILE_DOCK_APP_IDS, portfolio, type AppId } from '../../data/portfolio'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useAppsStore, type AppDefinition } from '../../store/useAppsStore'
import { useWindowsStore } from '../../store/windows'
import { Z_INDEX } from '../../styles/zIndex'
import { preloadAppWindow } from '../windows/lazyApps'
import { StartMenu } from './StartMenu'

interface DockProps {
  isStartMenuOpen: boolean
  onToggleStartMenu: () => void
  onCloseStartMenu: () => void
}

interface DockItemProps {
  app: AppDefinition
  isOpen: boolean
  isFocused: boolean
  mouseX: MotionValue<number>
  magnifyEnabled: boolean
  onClick: () => void
}

function DockAppButton({
  app,
  isOpen,
  isFocused,
  mouseX,
  magnifyEnabled,
  onClick,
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
        data-app-id={app.id}
        onClick={onClick}
        onMouseEnter={() => preloadAppWindow(app.id)}
        onFocus={() => preloadAppWindow(app.id)}
        aria-label={app.title}
        style={magnifyEnabled ? { scale, transformOrigin: 'bottom center' } : undefined}
        className={[
          'group relative flex h-10 w-10 items-center justify-center rounded-xl border',
          'transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
          isFocused
            ? 'border-accent/55 bg-accent/15 text-accent'
            : 'border-[var(--glass-border)] bg-[var(--glass-tile)] text-text hover:border-accent/45 hover:bg-[var(--glass-tile-hover)] hover:text-accent',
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

      {/* Open / focused indicator dot */}
      <span
        aria-hidden="true"
        className={[
          'mt-1 h-1 rounded-full transition-all duration-150',
          isFocused
            ? 'w-2.5 bg-accent opacity-100 shadow-[0_0_8px_var(--accent)]'
            : isOpen
              ? 'w-1 bg-accent/55 opacity-100'
              : 'w-1 opacity-0',
        ].join(' ')}
      />
    </div>
  )
}

export function Dock({
  isStartMenuOpen,
  onToggleStartMenu,
  onCloseStartMenu,
}: DockProps) {
  const { profile } = portfolio
  const apps = useAppsStore((state) => state.apps)
  const openApp = useAppsStore((state) => state.openApp)
  const windows = useWindowsStore((state) => state.windows)
  const focusedWindowId = useWindowsStore((state) => state.focusedWindowId)
  const minimizeWindow = useWindowsStore((state) => state.minimizeWindow)
  const restoreWindow = useWindowsStore((state) => state.restoreWindow)
  const focusWindow = useWindowsStore((state) => state.focusWindow)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const desktopStartBtnRef = useRef<HTMLButtonElement>(null)
  const mobileMoreBtnRef = useRef<HTMLButtonElement>(null)
  const mouseX = useMotionValue(Number.POSITIVE_INFINITY)

  const handleDockAppClick = (appId: AppId) => {
    const win = windows.find((w) => w.appId === appId)
    if (!win) {
      openApp(appId)
      return
    }
    if (win.minimized) {
      restoreWindow(win.id)
      return
    }
    if (focusedWindowId === win.id) {
      minimizeWindow(win.id)
      return
    }
    focusWindow(win.id)
  }

  const mobileApps = MOBILE_DOCK_APP_IDS.map((id) =>
    apps.find((app) => app.id === id),
  ).filter((app): app is AppDefinition => Boolean(app))

  const isSmallScreen = !useMediaQuery('(min-width: 640px)')
  const activeStartTriggerRef = isSmallScreen ? mobileMoreBtnRef : desktopStartBtnRef

  return (
    <div
      style={{ zIndex: Z_INDEX.DOCK }}
      className="pointer-events-none fixed inset-x-0 bottom-3 flex justify-center px-3"
    >
      <div className="pointer-events-auto relative w-full sm:w-auto">
        <StartMenu
          isOpen={isStartMenuOpen}
          onClose={onCloseStartMenu}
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
              onClick={onToggleStartMenu}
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
            {apps.map((app) => {
              const win = windows.find((w) => w.appId === app.id)
              const isOpen = Boolean(win)
              const isFocused = Boolean(win && !win.minimized && focusedWindowId === win.id)

              return (
                <DockAppButton
                  key={app.id}
                  app={app}
                  isOpen={isOpen}
                  isFocused={isFocused}
                  mouseX={mouseX}
                  magnifyEnabled={!prefersReducedMotion}
                  onClick={() => handleDockAppClick(app.id)}
                />
              )
            })}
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
            const win = windows.find((w) => w.appId === app.id)
            const isOpen = Boolean(win)
            const isFocused = Boolean(win && !win.minimized && focusedWindowId === win.id)

            return (
              <button
                key={app.id}
                type="button"
                data-app-id={app.id}
                onClick={() => handleDockAppClick(app.id)}
                onTouchStart={() => preloadAppWindow(app.id)}
                onFocus={() => preloadAppWindow(app.id)}
                aria-label={app.title}
                className={[
                  'flex flex-col items-center gap-0.5 rounded-xl px-2 py-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  isFocused ? 'text-accent' : 'text-text-muted hover:text-accent',
                ].join(' ')}
              >
                <Icon className="h-[18px] w-[18px] stroke-[1.75]" aria-hidden="true" />
                <span className="text-[10px] font-medium leading-none text-text">
                  {app.title === 'About Me' ? 'About' : app.title}
                </span>
                <span
                  aria-hidden="true"
                  className={[
                    'h-1 rounded-full transition-all duration-150',
                    isFocused
                      ? 'w-2 bg-accent opacity-100'
                      : isOpen
                        ? 'w-1 bg-accent/55 opacity-100'
                        : 'w-1 opacity-0',
                  ].join(' ')}
                />
              </button>
            )
          })}

          <button
            ref={mobileMoreBtnRef}
            type="button"
            onClick={onToggleStartMenu}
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
