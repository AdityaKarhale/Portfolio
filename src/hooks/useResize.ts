import { useCallback, useEffect, useRef, useState, type PointerEvent } from 'react'
import {
  MIN_WINDOW_HEIGHT,
  MIN_WINDOW_WIDTH,
  clamp,
  getWorkArea,
  type WindowBounds,
} from '../constants/windowDefaults'

export type ResizeDirection = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

interface UseResizeOptions {
  bounds: WindowBounds
  disabled: boolean
  onFocus: () => void
  onCommit: (bounds: WindowBounds) => void
}

export function useResize({ bounds, disabled, onFocus, onCommit }: UseResizeOptions) {
  const [liveBounds, setLiveBounds] = useState<WindowBounds | null>(null)
  const cleanupRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    return () => {
      cleanupRef.current?.()
    }
  }, [])

  const startResize = useCallback(
    (direction: ResizeDirection, event: PointerEvent<HTMLElement>) => {
      if (disabled) return
      if (event.pointerType === 'mouse' && event.button !== 0) return

      event.stopPropagation()
      event.preventDefault()
      onFocus()

      const startClientX = event.clientX
      const startClientY = event.clientY
      const start = { ...bounds }
      let latestBounds: WindowBounds = start

      setLiveBounds(start)

      const handlePointerMove = (moveEvent: globalThis.PointerEvent) => {
        const dx = moveEvent.clientX - startClientX
        const dy = moveEvent.clientY - startClientY
        const workArea = getWorkArea(window.innerWidth, window.innerHeight)

        let nextX = start.x
        let nextY = start.y
        let nextW = start.width
        let nextH = start.height

        const minW = Math.min(MIN_WINDOW_WIDTH, workArea.width)
        const minH = Math.min(MIN_WINDOW_HEIGHT, workArea.height)

        if (direction.includes('e')) {
          nextW = clamp(start.width + dx, minW, workArea.right - start.x)
        } else if (direction.includes('w')) {
          const rightEdge = start.x + start.width
          nextX = clamp(start.x + dx, workArea.left, rightEdge - minW)
          nextW = rightEdge - nextX
        }

        if (direction.includes('s')) {
          nextH = clamp(start.height + dy, minH, workArea.bottom - start.y)
        } else if (direction.includes('n')) {
          const bottomEdge = start.y + start.height
          nextY = clamp(start.y + dy, workArea.top, bottomEdge - minH)
          nextH = bottomEdge - nextY
        }

        latestBounds = {
          x: Math.round(nextX),
          y: Math.round(nextY),
          width: Math.round(nextW),
          height: Math.round(nextH),
        }
        setLiveBounds(latestBounds)
      }

      const finishResize = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', finishResize)
        window.removeEventListener('pointercancel', finishResize)
        cleanupRef.current = null

        setLiveBounds(null)
        onCommit(latestBounds)
      }

      cleanupRef.current?.()
      cleanupRef.current = () => {
        window.removeEventListener('pointermove', handlePointerMove)
        window.removeEventListener('pointerup', finishResize)
        window.removeEventListener('pointercancel', finishResize)
      }

      window.addEventListener('pointermove', handlePointerMove)
      window.addEventListener('pointerup', finishResize)
      window.addEventListener('pointercancel', finishResize)
    },
    [bounds, disabled, onCommit, onFocus],
  )

  return {
    liveBounds,
    isResizing: liveBounds !== null,
    startResize,
  }
}
