import { useCallback, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useAppsStore } from '../../store/useAppsStore'
import { useWindowsStore } from '../../store/windows'
import { Z_INDEX } from '../../styles/zIndex'
import { WindowManager } from '../windows/WindowManager'
import { CommandPalette } from './CommandPalette'
import { ContextMenu } from './ContextMenu'
import { DesktopFolders } from './DesktopFolders'
import { Dock } from './Dock'
import { Hero } from './Hero'
import { TopBar } from './TopBar'
import { Wallpaper } from './Wallpaper'
import { ClockWidget } from './widgets/ClockWidget'
import { CurrentlyBuildingWidget } from './widgets/CurrentlyBuildingWidget'
import { GitHubWidget } from './widgets/GitHubWidget'
import { StickyNoteWidget } from './widgets/StickyNoteWidget'

export function Desktop() {
  const desktopBoundsRef = useRef<HTMLDivElement>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const isCoarsePointer = useMediaQuery('(pointer: coarse)')

  const apps = useAppsStore((state) => state.apps)
  const openApp = useAppsStore((state) => state.openApp)
  const focusedWindowId = useWindowsStore((state) => state.focusedWindowId)
  const closeWindow = useWindowsStore((state) => state.closeWindow)

  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [isStartMenuOpen, setIsStartMenuOpen] = useState(false)
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number } | null>(null)
  const [githubRefreshToken, setGithubRefreshToken] = useState(0)

  const isWidgetDraggable = isDesktop && !isCoarsePointer

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setContextMenuPos(null)
        setIsStartMenuOpen(false)
        setIsCommandPaletteOpen((prev) => !prev)
        return
      }

      if (
        event.key === 'Escape' &&
        !isCommandPaletteOpen &&
        !isStartMenuOpen &&
        contextMenuPos === null &&
        focusedWindowId
      ) {
        closeWindow(focusedWindowId)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    closeWindow,
    contextMenuPos,
    focusedWindowId,
    isCommandPaletteOpen,
    isStartMenuOpen,
  ])

  const handleRefresh = useCallback(() => {
    try {
      window.sessionStorage.removeItem('portfolio-github-cache-v1')
    } catch {
      // Ignore storage errors
    }
    setGithubRefreshToken((token) => token + 1)
  }, [])

  const handleToggleStartMenu = useCallback(() => {
    setContextMenuPos(null)
    setIsStartMenuOpen((prev) => !prev)
  }, [])

  const handleCloseStartMenu = useCallback(() => {
    setIsStartMenuOpen(false)
  }, [])

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-bg text-text select-none">
      <a
        href="#desktop-workspace"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:rounded-xl focus:border focus:border-accent focus:bg-surface focus:px-3 focus:py-1.5 focus:text-xs focus:font-medium focus:text-accent focus:shadow-md focus:outline-none"
      >
        Skip to desktop
      </a>

      <Wallpaper />

      <TopBar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      <main
        id="desktop-workspace"
        tabIndex={-1}
        ref={desktopBoundsRef}
        aria-label="Desktop workspace"
        style={{ zIndex: Z_INDEX.DESKTOP_CONTENT }}
        onClick={() => {
          setSelectedFolderId(null)
          setContextMenuPos(null)
        }}
        onContextMenu={(event) => {
          event.preventDefault()
          setContextMenuPos({ x: event.clientX, y: event.clientY })
        }}
        className="relative flex-1 overflow-y-auto px-4 pt-6 pb-24 outline-none sm:px-6 sm:pt-10 lg:overflow-hidden lg:pt-5 lg:pb-20"
      >
        <h1 className="sr-only">
          Aditya Karhale - Software Engineer (Trainee) Portfolio
        </h1>

        <nav aria-label="Portfolio sections" className="sr-only">
          <ul>
            {apps.map((app) => (
              <li key={app.id}>
                <a
                  href={`#${app.id}`}
                  onClick={(event) => {
                    event.preventDefault()
                    openApp(app.id)
                  }}
                >
                  {app.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex h-full w-full flex-col gap-8 lg:grid lg:grid-cols-[320px_1fr_auto] lg:items-center lg:gap-6">
          {/* Center Hero */}
          <div className="order-1 flex items-center justify-center lg:order-2">
            <Hero />
          </div>

          {/* Left Column Widgets (desktop) / 2-col grid (tablet) / stacked (mobile) */}
          <div className="order-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:order-1 lg:grid-cols-1 lg:self-start">
            <ClockWidget
              constraintsRef={desktopBoundsRef}
              isDraggable={isWidgetDraggable}
              delay={0.06}
            />
            <CurrentlyBuildingWidget
              constraintsRef={desktopBoundsRef}
              isDraggable={isWidgetDraggable}
              delay={0.12}
            />
            <GitHubWidget
              key={githubRefreshToken}
              constraintsRef={desktopBoundsRef}
              isDraggable={isWidgetDraggable}
              delay={0.18}
            />
            <StickyNoteWidget
              constraintsRef={desktopBoundsRef}
              isDraggable={isWidgetDraggable}
              delay={0.24}
            />
          </div>

          {/* Right Column Project Folders (desktop) / 2-col grid (mobile) / hidden (tablet) */}
          <div className="order-3 sm:hidden lg:block lg:self-start">
            <DesktopFolders
              selectedId={selectedFolderId}
              onSelect={setSelectedFolderId}
              variant={isDesktop ? 'desktop' : 'mobile'}
            />
          </div>
        </div>
      </main>

      <WindowManager />

      <Dock
        isStartMenuOpen={isStartMenuOpen}
        onToggleStartMenu={handleToggleStartMenu}
        onCloseStartMenu={handleCloseStartMenu}
      />

      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
      />

      <ContextMenu
        position={contextMenuPos}
        onClose={() => setContextMenuPos(null)}
        onRefresh={handleRefresh}
      />
    </div>
  )
}
