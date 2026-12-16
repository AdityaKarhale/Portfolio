import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Image, Layers, Mail, MonitorDown, Moon, RefreshCw, Sun } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { useAppsStore } from '../../store/useAppsStore'
import { useThemeStore } from '../../store/useThemeStore'
import { WALLPAPERS, useWallpaperStore } from '../../store/useWallpaperStore'
import { useWindowsStore } from '../../store/windows'
import { Z_INDEX } from '../../styles/zIndex'

interface ContextMenuProps {
  position: { x: number; y: number } | null
  onClose: () => void
  onRefresh: () => void
}

export function ContextMenu({ position, onClose, onRefresh }: ContextMenuProps) {
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const wallpaper = useWallpaperStore((state) => state.wallpaper)
  const cycleWallpaper = useWallpaperStore((state) => state.cycleWallpaper)
  const openApp = useAppsStore((state) => state.openApp)
  const windows = useWindowsStore((state) => state.windows)
  const minimizeAll = useWindowsStore((state) => state.minimizeAll)
  const closeAll = useWindowsStore((state) => state.closeAll)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!position) return

    const handlePointerDown = (event: PointerEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose()
      }
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [position, onClose])

  const currentWallpaperLabel =
    WALLPAPERS.find((w) => w.id === wallpaper)?.label ?? wallpaper

  const hasWindows = windows.length > 0
  const hasVisibleWindows = windows.some((w) => !w.minimized)

  const clampedX =
    position && typeof window !== 'undefined'
      ? Math.min(position.x, Math.max(12, window.innerWidth - 224))
      : 0
  const clampedY =
    position && typeof window !== 'undefined'
      ? Math.min(position.y, Math.max(44, window.innerHeight - 275))
      : 0

  return (
    <AnimatePresence>
      {position && (
        <motion.div
          ref={menuRef}
          role="menu"
          aria-label="Desktop context menu"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.14, ease: 'easeOut' }}
          style={{
            left: clampedX,
            top: clampedY,
            transformOrigin: 'top left',
            zIndex: Z_INDEX.OVERLAYS,
          }}
          onClick={(event) => event.stopPropagation()}
          onContextMenu={(event) => event.preventDefault()}
          className="fixed w-52 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-surface)] p-1.5 shadow-[var(--glass-shadow)] backdrop-blur-xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              toggleTheme()
              onClose()
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            {theme === 'dark' ? (
              <Sun className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            ) : (
              <Moon className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            )}
            <span>Toggle theme</span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              cycleWallpaper()
              onClose()
            }}
            className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <span className="flex items-center gap-2.5">
              <Image className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
              <span>Change wallpaper</span>
            </span>
            <span className="font-mono text-[10px] text-text-muted">
              {currentWallpaperLabel}
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              onRefresh()
              onClose()
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <RefreshCw className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span>Refresh</span>
          </button>

          <div className="my-1 h-px bg-border/70" aria-hidden="true" />

          <button
            type="button"
            role="menuitem"
            disabled={!hasVisibleWindows}
            onClick={() => {
              minimizeAll()
              onClose()
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-45"
          >
            <MonitorDown className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span>Show desktop</span>
          </button>

          <button
            type="button"
            role="menuitem"
            disabled={!hasWindows}
            onClick={() => {
              closeAll()
              onClose()
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:pointer-events-none disabled:opacity-45"
          >
            <Layers className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span>Close all windows</span>
          </button>

          <div className="my-1 h-px bg-border/70" aria-hidden="true" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              openApp('contact')
              onClose()
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-text transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Mail className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
            <span>Open Contact</span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
