import type { PointerEvent } from 'react'
import type { ResizeDirection } from '../../hooks/useResize'

interface ResizeHandlesProps {
  onStartResize: (direction: ResizeDirection, event: PointerEvent<HTMLElement>) => void
}

const HANDLES: { direction: ResizeDirection; className: string; label: string }[] = [
  { direction: 'n', className: '-top-[3px] left-2 right-2 h-[6px] cursor-ns-resize', label: 'Resize north' },
  { direction: 's', className: '-bottom-[3px] left-2 right-2 h-[6px] cursor-ns-resize', label: 'Resize south' },
  { direction: 'e', className: '-right-[3px] top-2 bottom-2 w-[6px] cursor-ew-resize', label: 'Resize east' },
  { direction: 'w', className: '-left-[3px] top-2 bottom-2 w-[6px] cursor-ew-resize', label: 'Resize west' },
  { direction: 'nw', className: '-top-[3px] -left-[3px] h-[8px] w-[8px] cursor-nwse-resize z-10', label: 'Resize north-west' },
  { direction: 'ne', className: '-top-[3px] -right-[3px] h-[8px] w-[8px] cursor-nesw-resize z-10', label: 'Resize north-east' },
  { direction: 'sw', className: '-bottom-[3px] -left-[3px] h-[8px] w-[8px] cursor-nesw-resize z-10', label: 'Resize south-west' },
  { direction: 'se', className: '-bottom-[3px] -right-[3px] h-[8px] w-[8px] cursor-nwse-resize z-10', label: 'Resize south-east' },
]

export function ResizeHandles({ onStartResize }: ResizeHandlesProps) {
  return (
    <>
      {HANDLES.map((handle) => (
        <div
          key={handle.direction}
          aria-hidden="true"
          data-resize-handle={handle.direction}
          onPointerDown={(event) => onStartResize(handle.direction, event)}
          className={`absolute touch-none select-none ${handle.className}`}
        />
      ))}
    </>
  )
}
