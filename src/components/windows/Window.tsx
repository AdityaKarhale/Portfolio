import { motion, useReducedMotion } from 'framer-motion'
import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import {
  MOBILE_DOCK_INSET_BOTTOM,
  TOP_BAR_HEIGHT,
} from '../../constants/windowDefaults'
import type { AppId } from '../../data/portfolio'
import { useDrag } from '../../hooks/useDrag'
import { useResize } from '../../hooks/useResize'
import { getAppDefinition, type OpenAppPayload } from '../../store/useAppsStore'
import { useWindowsStore, type WindowState } from '../../store/windows'
import { ResizeHandles } from './ResizeHandles'
import { WindowErrorBoundary } from './WindowErrorBoundary'
import { WindowTitleBar } from './WindowTitleBar'
import {
  LazyAbout,
  LazyContact,
  LazyEducation,
  LazyProjects,
  LazyResume,
  LazySkills,
} from './lazyApps'

export interface WindowProps {
  windowState: WindowState
  isFocused: boolean
  isMobile: boolean
}

function WindowLoadingSkeleton() {
  return (
    <div
      aria-label="Loading window content"
      className="mx-auto w-full max-w-3xl space-y-4 p-5 animate-pulse motion-reduce:animate-none"
    >
      <div className="h-6 w-44 rounded-lg bg-text/10" />
      <div className="h-4 w-2/3 rounded bg-text/8" />
      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
        <div className="h-28 rounded-2xl bg-text/8" />
        <div className="h-28 rounded-2xl bg-text/8" />
      </div>
    </div>
  )
}

function renderAppBody(appId: AppId, payload?: OpenAppPayload) {
  switch (appId) {
    case 'about':
      return <LazyAbout />
    case 'skills':
      return <LazySkills />
    case 'projects':
      return <LazyProjects payload={payload} />
    case 'education':
      return <LazyEducation />
    case 'contact':
      return <LazyContact />
    case 'resume':
      return <LazyResume />
  }
}

function findVisibleDockTrigger(appId: AppId): HTMLElement | null {
  const elements = document.querySelectorAll<HTMLElement>(`[data-app-id="${appId}"]`)
  for (const el of elements) {
    const rect = el.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      return el
    }
  }
  return null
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

  const dialogRef = useRef<HTMLElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  const appDef = getAppDefinition(windowState.appId)

  // Capture trigger element on mount and restore focus on close if no other window is focused
  useEffect(() => {
    previousFocusRef.current = document.activeElement as HTMLElement | null
    const appId = windowState.appId

    return () => {
      if (useWindowsStore.getState().focusedWindowId !== null) return
      window.requestAnimationFrame(() => {
        const dockTrigger = findVisibleDockTrigger(appId)
        if (dockTrigger) {
          dockTrigger.focus({ preventScroll: true })
          return
        }
        if (previousFocusRef.current?.isConnected) {
          previousFocusRef.current.focus({ preventScroll: true })
        }
      })
    }
  }, [windowState.appId])

  // Move focus into the dialog when opened or restored to focus
  useEffect(() => {
    if (!isFocused || windowState.minimized) return
    const el = dialogRef.current
    if (!el || el.contains(document.activeElement)) return
    const frame = window.requestAnimationFrame(() => {
      el.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isFocused, windowState.minimized])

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

  const isEdgeToEdgeBody =
    windowState.appId === 'projects' || windowState.appId === 'resume'

  const bodyContent = (
    <WindowErrorBoundary>
      <Suspense fallback={<WindowLoadingSkeleton />}>
        {renderAppBody(windowState.appId, windowState.payload)}
      </Suspense>
    </WindowErrorBoundary>
  )

  if (isMobile) {
    return (
      <motion.section
        ref={dialogRef}
        tabIndex={-1}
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
        className="fixed flex flex-col overflow-hidden border-y border-[var(--glass-border)] bg-[var(--glass-surface)] shadow-[var(--glass-shadow)] backdrop-blur-xl outline-none"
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
            isEdgeToEdgeBody
              ? 'flex-1 overflow-hidden'
              : 'window-scroll flex-1 overflow-y-auto p-5'
          }
        >
          {bodyContent}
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
        ref={dialogRef}
        tabIndex={-1}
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
          'relative flex h-full w-full flex-col overflow-hidden border bg-[var(--glass-surface)] backdrop-blur-xl outline-none',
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
            isEdgeToEdgeBody
              ? 'flex-1 overflow-hidden'
              : 'window-scroll flex-1 overflow-y-auto p-5 sm:p-6'
          }
        >
          {bodyContent}
        </div>
      </motion.section>
    </motion.div>
  )
}
