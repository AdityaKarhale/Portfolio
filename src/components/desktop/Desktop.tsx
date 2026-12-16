import { useCallback, useEffect, useRef, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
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

  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null)
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false)
  const [contextMenuPos, setContextMenuPos] = useState<{ x: number; y: number } | null>(null)
  const [githubRefreshToken, setGithubRefreshToken] = useState(0)

  const isWidgetDraggable = isDesktop && !isCoarsePointer

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setContextMenuPos(null)
        setIsCommandPaletteOpen((prev) => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  const handleRefresh = useCallback(() => {
    try {
      window.sessionStorage.removeItem('portfolio-github-cache-v1')
    } catch {
      // Ignore storage errors
    }
    setGithubRefreshToken((token) => token + 1)
  }, [])

  return (
    <div className="relative flex h-dvh w-full flex-col overflow-hidden bg-bg text-text select-none">
      <Wallpaper />

      <TopBar onOpenCommandPalette={() => setIsCommandPaletteOpen(true)} />

      <main
        ref={desktopBoundsRef}
        aria-label="Desktop workspace"
        onClick={() => {
          setSelectedFolderId(null)
          setContextMenuPos(null)
        }}
        onContextMenu={(event) => {
          event.preventDefault()
          setContextMenuPos({ x: event.clientX, y: event.clientY })
        }}
        className="relative z-10 flex-1 overflow-y-auto px-4 pt-6 pb-24 sm:px-6 sm:pt-10 lg:overflow-hidden lg:pt-5 lg:pb-20"
      >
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

      <Dock />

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
