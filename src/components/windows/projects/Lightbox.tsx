import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useState } from 'react'

interface LightboxProps {
  images: string[]
  initialIndex: number
  isOpen: boolean
  title: string
  onClose: () => void
}

export function Lightbox({
  images,
  initialIndex,
  isOpen,
  title,
  onClose,
}: LightboxProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [prevInitial, setPrevInitial] = useState(initialIndex)
  const [prevOpen, setPrevOpen] = useState(isOpen)
  const [index, setIndex] = useState(initialIndex)

  if (initialIndex !== prevInitial || isOpen !== prevOpen) {
    setPrevInitial(initialIndex)
    setPrevOpen(isOpen)
    setIndex(initialIndex)
  }

  const safeIndex = images.length > 0 ? index % images.length : 0

  useEffect(() => {
    if (!isOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        event.stopPropagation()
        onClose()
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        event.preventDefault()
        setIndex((i) => (i - 1 + images.length) % images.length)
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        event.preventDefault()
        setIndex((i) => (i + 1) % images.length)
      }
    }

    // Capture phase ensures Esc closes Lightbox without closing the parent Window
    window.addEventListener('keydown', handleKeyDown, true)
    return () => window.removeEventListener('keydown', handleKeyDown, true)
  }, [images.length, isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && images[safeIndex] && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${title} screenshot lightbox`}
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
          onClick={onClose}
          className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-bg/92 p-4 backdrop-blur-xl sm:p-6"
        >
          <div className="mb-3 flex w-full max-w-4xl items-center justify-between gap-2">
            <span className="font-mono text-xs text-text-muted">
              {title}
              {images.length > 1 ? ` · ${safeIndex + 1} / ${images.length}` : ''}
            </span>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] text-text transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            onClick={(event) => event.stopPropagation()}
            className="relative flex max-h-[calc(100%-3.5rem)] w-full max-w-4xl items-center justify-center"
          >
            <img
              src={images[safeIndex]}
              alt={`${title} screenshot ${safeIndex + 1}`}
              className="max-h-[70vh] w-auto max-w-full rounded-2xl border border-[var(--glass-border)] object-contain shadow-lg"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setIndex((i) => (i - 1 + images.length) % images.length)
                  }
                  aria-label="Previous screenshot"
                  className="absolute left-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-surface)] text-text backdrop-blur-md transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => setIndex((i) => (i + 1) % images.length)}
                  aria-label="Next screenshot"
                  className="absolute right-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-surface)] text-text backdrop-blur-md transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
