import { Pencil } from 'lucide-react'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { portfolio } from '../../../data/portfolio'

const { profile } = portfolio
import { DraggableWidget } from './DraggableWidget'

interface StickyNoteWidgetProps {
  constraintsRef: RefObject<HTMLDivElement | null>
  isDraggable: boolean
  delay?: number
}

const STICKY_NOTE_KEY = 'portfolio-sticky-note'

function loadNote(): string {
  try {
    const saved = window.localStorage.getItem(STICKY_NOTE_KEY)
    return saved !== null ? saved : profile.stickyNoteDefault
  } catch {
    return profile.stickyNoteDefault
  }
}

export function StickyNoteWidget({
  constraintsRef,
  isDraggable,
  delay,
}: StickyNoteWidgetProps) {
  const [note, setNote] = useState<string>(loadNote)
  const [isEditing, setIsEditing] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (isEditing) {
      textareaRef.current?.focus()
      const len = textareaRef.current?.value.length ?? 0
      textareaRef.current?.setSelectionRange(len, len)
    }
  }, [isEditing])

  const handleChange = (value: string) => {
    setNote(value)
    try {
      window.localStorage.setItem(STICKY_NOTE_KEY, value)
    } catch {
      // Ignore storage errors
    }
  }

  return (
    <DraggableWidget
      constraintsRef={constraintsRef}
      isDraggable={isDraggable}
      delay={delay}
      ariaLabel="Sticky note widget"
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <h2 className="text-xs font-semibold tracking-tight text-text">Note</h2>
        <button
          type="button"
          onPointerDown={(event) => event.stopPropagation()}
          onClick={() => setIsEditing((prev) => !prev)}
          aria-label={isEditing ? 'Done editing note' : 'Edit sticky note'}
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] text-text-muted transition-colors hover:bg-text/6 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Pencil className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{isEditing ? 'Done' : 'Edit'}</span>
        </button>
      </div>

      {isEditing ? (
        <textarea
          ref={textareaRef}
          value={note}
          rows={3}
          aria-label="Sticky note content"
          onPointerDown={(event) => event.stopPropagation()}
          onChange={(event) => handleChange(event.target.value)}
          onBlur={() => setIsEditing(false)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              setIsEditing(false)
            }
          }}
          className="w-full resize-none rounded-lg border border-accent/40 bg-bg/50 p-2 text-xs leading-relaxed text-text outline-none focus-visible:ring-2 focus-visible:ring-accent"
        />
      ) : (
        <p
          onDoubleClick={() => setIsEditing(true)}
          onClick={() => {
            if (!isDraggable) setIsEditing(true)
          }}
          title="Double-click to edit"
          className="min-h-[3.25rem] whitespace-pre-wrap break-words rounded-lg border border-transparent p-1 text-xs leading-relaxed text-text-muted"
        >
          {note || profile.stickyNoteDefault}
        </p>
      )}
    </DraggableWidget>
  )
}
