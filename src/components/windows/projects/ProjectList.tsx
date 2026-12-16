import { motion, useReducedMotion } from 'framer-motion'
import { ChevronRight, PanelLeftClose } from 'lucide-react'
import { useRef, type KeyboardEvent } from 'react'
import type { ProjectItem } from '../../../data/portfolio'
import { ProjectIcon } from './projectIcons'

interface ProjectListProps {
  projects: ProjectItem[]
  selectedId: string
  onSelect: (id: string) => void
  variant: 'sidebar' | 'mobile'
  onCollapseSidebar?: () => void
}

export function ProjectList({
  projects,
  selectedId,
  onSelect,
  variant,
  onCollapseSidebar,
}: ProjectListProps) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const handleKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    if (projects.length === 0) return

    event.preventDefault()
    const currentIndex = Math.max(
      0,
      projects.findIndex((p) => p.id === selectedId),
    )
    const nextIndex =
      event.key === 'ArrowDown'
        ? (currentIndex + 1) % projects.length
        : (currentIndex - 1 + projects.length) % projects.length

    const nextProject = projects[nextIndex]
    if (nextProject) {
      onSelect(nextProject.id)
      itemRefs.current[nextIndex]?.focus()
    }
  }

  return (
    <div
      className={
        variant === 'sidebar'
          ? 'flex h-full flex-col'
          : 'flex h-full flex-col p-4'
      }
    >
      <div
        className={
          variant === 'sidebar'
            ? 'flex items-center justify-between border-b border-border/70 px-3.5 py-2.5'
            : 'mb-3 flex items-center justify-between px-1'
        }
      >
        <div className="flex items-center gap-2">
          <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-text-muted">
            Projects
          </h3>
          <span className="rounded-md bg-text/6 px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
            {projects.length}
          </span>
        </div>

        {variant === 'sidebar' && onCollapseSidebar && (
          <button
            type="button"
            onClick={onCollapseSidebar}
            aria-label="Collapse project sidebar"
            title="Collapse sidebar"
            className="flex h-7 w-7 items-center justify-center rounded-lg text-text-muted transition-colors hover:bg-text/8 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <PanelLeftClose className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}
      </div>

      <ul
        role="listbox"
        aria-label="Select a project"
        onKeyDown={handleKeyDown}
        className={
          variant === 'sidebar'
            ? 'window-scroll flex-1 space-y-1.5 overflow-y-auto p-2.5'
            : 'window-scroll flex-1 space-y-2.5 overflow-y-auto pb-2'
        }
      >
        {projects.map((project, index) => {
          const isSelected = project.id === selectedId
          const previewStack = project.stack.slice(0, 3)

          return (
            <li key={project.id} role="option" aria-selected={isSelected}>
              <button
                ref={(el) => {
                  itemRefs.current[index] = el
                }}
                type="button"
                onClick={() => onSelect(project.id)}
                className={[
                  'group relative flex w-full items-start gap-2.5 rounded-xl border p-2.5 text-left transition-colors duration-150',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  variant === 'sidebar' && isSelected
                    ? 'border-accent/40 bg-accent/12'
                    : 'border-transparent hover:border-[var(--glass-border)] hover:bg-[var(--glass-tile)]',
                  variant === 'mobile'
                    ? 'border-[var(--glass-border)] bg-[var(--glass-tile)] p-3.5'
                    : '',
                ].join(' ')}
              >
                {/* Sliding active accent indicator on sidebar */}
                {variant === 'sidebar' && isSelected && (
                  <motion.span
                    layoutId={
                      prefersReducedMotion ? undefined : 'projects-sidebar-indicator'
                    }
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute top-2 bottom-2 left-0 w-[3px] rounded-full bg-accent"
                  />
                )}

                <span
                  className={[
                    'mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors',
                    variant === 'sidebar' && isSelected
                      ? 'border-accent/40 bg-accent/15 text-accent'
                      : 'border-[var(--glass-border)] bg-bg/40 text-text-muted group-hover:text-accent',
                  ].join(' ')}
                >
                  <ProjectIcon projectId={project.id} className="h-4 w-4 stroke-[1.75]" />
                </span>

                <div className="min-w-0 flex-1 space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={[
                        'truncate text-xs font-semibold tracking-tight',
                        variant === 'sidebar' && isSelected
                          ? 'text-accent'
                          : 'text-text',
                      ].join(' ')}
                    >
                      {project.shortName}
                    </span>

                    {variant === 'mobile' && (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-text-muted"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {previewStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[var(--glass-border)] bg-bg/45 px-1.5 py-0.5 font-mono text-[10px] leading-none text-text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
