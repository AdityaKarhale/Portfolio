import { useMotionValue } from 'framer-motion'
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import {
  MIN_TITLE_BAR_VISIBLE_X,
  TOP_BAR_HEIGHT,
  WINDOW_TITLE_BAR_HEIGHT,
  clamp,
} from '../constants/windowDefaults'

interface UseDragOptions {
  x: number
  y: number
  width: number
  disabled: boolean
  onFocus: () => void
  onCommit: (x: number, y: number) => void
}

export function useDrag({
  x,
  y,
  width,
  disabled,
  onFocus,
  onCommit,
}: UseDragOptions) {
  const dragX = useMotionValue(0)
  const dragY = useMotionValue(0)
  const [isDragging, setIsDragging] = useState(false)

  const pendingResetRef = useRef(false)
  const cleanupRef = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    if (pendingResetRef.current) {
      dragX.set(0)
      dragY.set(0)
      pendingResetRef.current = false
    }
  }, [x, y, dragX, dragY])

  useEffect(() => {
    return () => {
      cleanupRef.current?.()
    }
  }, [])

  const handlePointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (disabled) return
      if (event.pointerType === 'mouse' && event.button !== 0) return

      const target = event.target as HTMLElement
      if (target.closest('button')) return

      onFocus()

      const startClientX = event.clientX
      const startClientY = event.clientY
      const startWinX = x
      const startWinY = y
      const winWidth = width
      let latestX = startWinX
      let latestY = startWinY
      let moved = false

      const handlePointerMove = (moveEvent: globalThis.PointerEvent) => {
        const dx = moveEvent.clientX - startClientX
        const dy = moveEvent.clientY - startClientY

        if (!moved && (Math.abs(dx) > 2 || Math.abs(dy) > 2)) {
          moved = true
          setIsDragging(true)
        }

        if (!moved) return

        const minX = -(winWidth - MIN_TITLE_BAR_VISIBLE_X)
        const maxX = window.innerWidth - MIN_TITLE_BAR_VISIBLE_X
        const minY = TOP_BAR_HEIGHT
        const maxY = Math.max(TOP_BAR_HEIGHT, window.innerHeight - WINDOW_TITLE_BAR_HEIGHT)

        latestX = Math.round(clamp(startWinX + dx, minX, maxX))
        latestY = Math.round(clamp(startWinY + dy, minY, maxY))

        dragX.set(latestX - startWinX)
        dragY.set(latestY - startWinY)
      }

      const finishDrag = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', finishDrag)
        window.removeEventListener('pointercancel', finishDrag)
        cleanupRef.current = null

        setIsDragging(false)

        if (moved && (latestX !== startWinX || latestY !== startWinY)) {
          pendingResetRef.current = true
          onCommit(latestX, latestY)
        } else {
          dragX.set(0)
          dragY.set(0)
        }
      }

      cleanupRef.current?.()
      cleanupRef.current = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', finishDrag)
        window.removeEventListener('pointercancel', finishDrag)
      }

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', finishDrag)
      window.addEventListener('pointercancel', finishDrag)
    },
    [disabled, dragX, dragY, onCommit, onFocus, width, x, y],
  )

  return {
    dragX,
    dragY,
    isDragging,
    handlePointerDown,
  }
}
