import { AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import { MOBILE_BREAKPOINT } from '../../constants/windowDefaults'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useWindowsStore } from '../../store/windows'
import { Z_INDEX } from '../../styles/zIndex'
import { Window } from './Window'

export function WindowManager() {
  const windows = useWindowsStore((state) => state.windows)
  const focusedWindowId = useWindowsStore((state) => state.focusedWindowId)
  const clampWindowsToViewport = useWindowsStore((state) => state.clampWindowsToViewport)

  const isMobile = !useMediaQuery(`(min-width: ${MOBILE_BREAKPOINT}px)`)

  useEffect(() => {
    const handleResize = () => {
      clampWindowsToViewport(window.innerWidth, window.innerHeight)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [clampWindowsToViewport])

  return (
    <div
      aria-label="Application windows"
      style={{ zIndex: Z_INDEX.WINDOWS_LAYER }}
      className="pointer-events-none fixed inset-0"
    >
      <AnimatePresence>
        {windows.map((win) => (
          <Window
            key={win.id}
            windowState={win}
            isFocused={focusedWindowId === win.id && !win.minimized}
            isMobile={isMobile}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
