import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react'
import { useState, type KeyboardEvent } from 'react'
import type { ProjectItem } from '../../../data/portfolio'
import { ProjectIcon } from './projectIcons'

interface ScreenshotGalleryProps {
  project: ProjectItem
  onOpenLightbox: (images: string[], index: number) => void
}

export function ScreenshotGallery({ project, onOpenLightbox }: ScreenshotGalleryProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [prevProjectId, setPrevProjectId] = useState(project.id)
  const [activeIndex, setActiveIndex] = useState(0)
  const [failedUrls, setFailedUrls] = useState<Record<string, true>>({})

  if (project.id !== prevProjectId) {
    setPrevProjectId(project.id)
    setActiveIndex(0)
  }

  const validImages = project.screenshots.filter((src) => !failedUrls[src])
  const safeIndex = validImages.length > 0 ? activeIndex % validImages.length : 0
  const activeSrc = validImages[safeIndex]

  const handlePrev = () => {
    if (validImages.length <= 1) return
    setActiveIndex((idx) => (idx - 1 + validImages.length) % validImages.length)
  }

  const handleNext = () => {
    if (validImages.length <= 1) return
    setActiveIndex((idx) => (idx + 1) % validImages.length)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (validImages.length <= 1) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      handlePrev()
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      handleNext()
    }
  }

  if (validImages.length === 0 || !activeSrc) {
    return (
      <div
        aria-label={`${project.shortName} screenshot placeholder`}
        className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-tile)] p-6 text-center"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle, rgba(148, 163, 184, 0.22) 1px, transparent 1px), radial-gradient(at 20% 25%, rgba(45, 212, 191, 0.14) 0px, transparent 55%)',
            backgroundSize: '20px 20px, 100% 100%',
          }}
        />
        <div className="relative flex flex-col items-center gap-2.5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/12 text-accent backdrop-blur-md">
            <ProjectIcon projectId={project.id} className="h-6 w-6 stroke-[1.75]" />
          </span>
          <p className="text-sm font-medium text-text">Screenshot coming soon</p>
          <p className="font-mono text-[11px] text-text-muted">
            add images to public/projects/{project.id}/
          </p>
        </div>
      </div>
    )
  }

  return (
    <div
      tabIndex={validImages.length > 1 ? 0 : undefined}
      onKeyDown={handleKeyDown}
      aria-label={`${project.shortName} screenshots`}
      className="space-y-2.5 outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-2xl"
    >
      <div className="group relative aspect-video w-full overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-bg/40">
        <button
          type="button"
          onClick={() => onOpenLightbox(validImages, safeIndex)}
          aria-label={`View ${project.shortName} screenshot ${safeIndex + 1} in lightbox`}
          className="relative block h-full w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={activeSrc}
              src={activeSrc}
              alt={`${project.title} screenshot ${safeIndex + 1}`}
              loading="lazy"
              initial={prefersReducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
              onError={() => {
                setFailedUrls((prev) => ({ ...prev, [activeSrc]: true }))
              }}
              className="h-full w-full object-cover"
            />
          </AnimatePresence>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-lg border border-[var(--glass-border)] bg-[var(--glass-surface)] px-2 py-1 font-mono text-[10px] text-text opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100"
          >
            <Expand className="h-3 w-3" />
            <span>Expand</span>
          </span>
        </button>

        {validImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous screenshot"
              className="absolute top-1/2 left-2.5 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-surface)] text-text backdrop-blur-md transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next screenshot"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-full border border-[var(--glass-border)] bg-[var(--glass-surface)] text-text backdrop-blur-md transition-colors hover:border-accent/45 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {validImages.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1" aria-label="Screenshot thumbnails">
          {validImages.map((src, idx) => {
            const isSelected = idx === safeIndex
            return (
              <button
                key={src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show screenshot ${idx + 1}`}
                aria-pressed={isSelected}
                className={[
                  'relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border transition-all',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  isSelected
                    ? 'border-accent ring-1 ring-accent/50'
                    : 'border-[var(--glass-border)] opacity-70 hover:opacity-100',
                ].join(' ')}
              >
                <img
                  src={src}
                  alt=""
                  loading="lazy"
                  onError={() => {
                    setFailedUrls((prev) => ({ ...prev, [src]: true }))
                  }}
                  className="h-full w-full object-cover"
                />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
