import { motion, useReducedMotion } from 'framer-motion'
import { useCallback, useState } from 'react'
import {
  MOBILE_DOCK_INSET_BOTTOM,
  TOP_BAR_HEIGHT,
} from '../../constants/windowDefaults'
import type { AppId } from '../../data/portfolio'
import { useDrag } from '../../hooks/useDrag'
import { useResize } from '../../hooks/useResize'
import { getAppDefinition, type OpenAppPayload } from '../../store/useAppsStore'
import { useWindowsStore, type WindowState } from '../../store/windows'
import { About } from './About'
import { Contact } from './Contact'
import { Education } from './Education'
import { Projects } from './Projects'
import { ResizeHandles } from './ResizeHandles'
import { Resume } from './Resume'
import { Skills } from './Skills'
import { WindowTitleBar } from './WindowTitleBar'

export interface WindowProps {
  windowState: WindowState
  isFocused: boolean
  isMobile: boolean
}

function renderAppBody(appId: AppId, payload?: OpenAppPayload) {
  switch (appId) {
    case 'about':
      return <About />
    case 'skills':
      return <Skills />
    case 'projects':
      return <Projects payload={payload} />
    case 'education':
      return <Education />
    case 'contact':
      return <Contact />
    case 'resume':
      return <Resume />
  }
}

export function Window({ windowState, isFocused, isMobile }: WindowProps) {
  const focusWindow = useWindowsStore((state) => state.focusWindow)
  const closeWindow = useWindowsStore((state) => state.closeWindow)
  const minimizeWindow = useWindowsStore((state) => state.minimizeWindow)
  const toggleMaximize = useWindowsStore((state) => state.toggleMaximize)
  const moveWindow = useWindowsStore((state) => state.moveWindow)
  const resizeWindow = useWindowsStore((state) => state.resizeWindow)

  const prefersReducedMotion = Boolean(useReducedMotion())
  const [settledMinimized, setSettledMinimized] = useState(false)

  const appDef = getAppDefinition(windowState.appId)

  const handleFocus = useCallback(() => {
    focusWindow(windowState.id)
  }, [focusWindow, windowState.id])

  const handleCommitMove = useCallback(
    (nextX: number, nextY: number) => {
      moveWindow(windowState.id, nextX, nextY)
    },
    [moveWindow, windowState.id],
  )

  const handleCommitResize = useCallback(
    (bounds: { x: number; y: number; width: number; height: number }) => {
      resizeWindow(windowState.id, bounds)
    },
    [resizeWindow, windowState.id],
  )

  const { dragX, dragY, isDragging, handlePointerDown } = useDrag({
    x: windowState.x,
    y: windowState.y,
    width: windowState.width,
    disabled: isMobile || windowState.maximized,
    onFocus: handleFocus,
    onCommit: handleCommitMove,
  })

  const { liveBounds, isResizing, startResize } = useResize({
    bounds: {
      x: windowState.x,
      y: windowState.y,
      width: windowState.width,
      height: windowState.height,
    },
    disabled: isMobile || windowState.maximized,
    onFocus: handleFocus,
    onCommit: handleCommitResize,
  })

  const activeBounds = liveBounds ?? {
    x: windowState.x,
    y: windowState.y,
    width: windowState.width,
    height: windowState.height,
  }

  const isVisuallyHidden = isMobile
    ? !isFocused || windowState.minimized
    : windowState.minimized && settledMinimized

  if (isMobile) {
    return (
      <motion.section
        role="dialog"
        aria-label={windowState.title}
        aria-hidden={isVisuallyHidden}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
        animate={
          isVisuallyHidden
            ? { opacity: 0, y: prefersReducedMotion ? 0 : '100%' }
            : { opacity: 1, y: 0 }
        }
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: '100%' }}
        transition={{ duration: prefersReducedMotion ? 0.12 : 0.22, ease: 'easeOut' }}
        onPointerDown={() => focusWindow(windowState.id)}
        onClick={(event) => event.stopPropagation()}
        onContextMenu={(event) => event.stopPropagation()}
        style={{
          zIndex: windowState.zIndex,
          top: TOP_BAR_HEIGHT,
          left: 0,
          width: '100%',
          height: `calc(100dvh - ${TOP_BAR_HEIGHT + MOBILE_DOCK_INSET_BOTTOM}px)`,
          visibility: isVisuallyHidden ? 'hidden' : 'visible',
          pointerEvents: isVisuallyHidden ? 'none' : 'auto',
        }}
        className="fixed flex flex-col overflow-hidden border-y border-[var(--glass-border)] bg-[var(--glass-surface)] shadow-[var(--glass-shadow)] backdrop-blur-xl"
      >
        <WindowTitleBar
          title={windowState.title}
          icon={appDef.icon}
          isFocused={isFocused}
          isMaximized={false}
          isMobile
          onPointerDown={() => {}}
          onDoubleClick={() => {}}
          onMinimize={() => minimizeWindow(windowState.id)}
          onToggleMaximize={() => toggleMaximize(windowState.id)}
          onClose={() => closeWindow(windowState.id)}
        />

        <div
          className={
            windowState.appId === 'projects'
              ? 'flex-1 overflow-hidden'
              : 'window-scroll flex-1 overflow-y-auto p-5'
          }
        >
          {renderAppBody(windowState.appId, windowState.payload)}
        </div>
      </motion.section>
    )
  }

  const minimizeDx = windowState.minimizeOffset?.dx ?? 0
  const minimizeDy = windowState.minimizeOffset?.dy ?? 240

  return (
    <motion.div
      initial={false}
      animate={{
        left: activeBounds.x,
        top: activeBounds.y,
        width: activeBounds.width,
        height: activeBounds.height,
      }}
      transition={{
        duration:
          windowState.animateBounds && !prefersReducedMotion && !isDragging && !isResizing
            ? 0.2
            : 0,
        ease: 'easeOut',
      }}
      style={{
        position: 'fixed',
        zIndex: windowState.zIndex,
        x: dragX,
        y: dragY,
        pointerEvents: isVisuallyHidden || windowState.minimized ? 'none' : 'auto',
        visibility: isVisuallyHidden ? 'hidden' : 'visible',
      }}
    >
      <motion.section
        role="dialog"
        aria-label={windowState.title}
        aria-hidden={windowState.minimized}
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
        animate={
          windowState.minimized
            ? {
                opacity: 0,
                scale: prefersReducedMotion ? 1 : 0.14,
                x: prefersReducedMotion ? 0 : minimizeDx,
                y: prefersReducedMotion ? 0 : minimizeDy,
              }
            : {
                opacity: 1,
                scale: 1,
                x: 0,
                y: 0,
              }
        }
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
        transition={{ duration: prefersReducedMotion ? 0.12 : 0.18, ease: 'easeOut' }}
        onAnimationStart={() => {
          if (!windowState.minimized && settledMinimized) {
            setSettledMinimized(false)
          }
        }}
        onAnimationComplete={() => {
          if (windowState.minimized) {
            setSettledMinimized(true)
          }
        }}
        onPointerDown={() => focusWindow(windowState.id)}
        onClick={(event) => event.stopPropagation()}
        onContextMenu={(event) => event.stopPropagation()}
        className={[
          'relative flex h-full w-full flex-col overflow-hidden border bg-[var(--glass-surface)] backdrop-blur-xl',
          'transition-[border-radius,border-color,box-shadow,opacity] duration-200',
          windowState.maximized ? 'rounded-lg' : 'rounded-2xl',
          isFocused
            ? 'border-accent/45 opacity-100 shadow-[0_24px_60px_-14px_rgba(15,23,42,0.28)] dark:shadow-[0_26px_64px_-14px_rgba(0,0,0,0.75)]'
            : 'border-[var(--glass-border)] opacity-[0.94] shadow-[var(--glass-shadow)]',
        ].join(' ')}
      >
        {!windowState.maximized && <ResizeHandles onStartResize={startResize} />}

        <WindowTitleBar
          title={windowState.title}
          icon={appDef.icon}
          isFocused={isFocused}
          isMaximized={windowState.maximized}
          isMobile={false}
          onPointerDown={handlePointerDown}
          onDoubleClick={() => toggleMaximize(windowState.id)}
          onMinimize={() => minimizeWindow(windowState.id)}
          onToggleMaximize={() => toggleMaximize(windowState.id)}
          onClose={() => closeWindow(windowState.id)}
        />

        <div
          className={
            windowState.appId === 'projects'
              ? 'flex-1 overflow-hidden'
              : 'window-scroll flex-1 overflow-y-auto p-5 sm:p-6'
          }
        >
          {renderAppBody(windowState.appId, windowState.payload)}
        </div>
      </motion.section>
    </motion.div>
  )
}
