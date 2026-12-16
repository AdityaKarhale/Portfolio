import { motion, useReducedMotion } from 'framer-motion'
import { FileText, Folder } from 'lucide-react'
import { useRef, type MouseEvent, type PointerEvent } from 'react'
import { PROJECT_SHORTCUTS } from '../../data/portfolio'
import { useAppsStore } from '../../store/useAppsStore'

interface DesktopFoldersProps {
  selectedId: string | null
  onSelect: (id: string | null) => void
  variant: 'desktop' | 'mobile'
}

interface FolderItemProps {
  id: string
  label: string
  kind: 'project' | 'resume'
  isSelected: boolean
  onSelect: (id: string) => void
  onOpen: () => void
  variant: 'desktop' | 'mobile'
}

function FolderItem({
  id,
  label,
  kind,
  isSelected,
  onSelect,
  onOpen,
  variant,
}: FolderItemProps) {
  const lastPointerTypeRef = useRef<string>('mouse')

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    lastPointerTypeRef.current = event.pointerType
  }

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    onSelect(id)

    if (lastPointerTypeRef.current === 'touch' || event.detail === 0) {
      onOpen()
    }
  }

  const handleDoubleClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation()
    if (lastPointerTypeRef.current !== 'touch') {
      onOpen()
    }
  }

  const Icon = kind === 'resume' ? FileText : Folder

  return (
    <button
      type="button"
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onDoubleClick={handleDoubleClick}
      onContextMenu={(event) => event.stopPropagation()}
      aria-label={kind === 'resume' ? 'Open Resume.pdf' : `Open ${label} project`}
      aria-pressed={isSelected}
      className={[
        'group flex items-center gap-2 rounded-2xl p-2 transition-all duration-150 ease-out motion-reduce:transition-none',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
        variant === 'desktop'
          ? 'w-[104px] flex-col text-center'
          : 'w-full flex-row border border-[var(--glass-border)] bg-[var(--glass-surface)] px-3 py-2.5 text-left backdrop-blur-md',
        isSelected
          ? 'bg-accent/15 ring-1 ring-accent/45'
          : variant === 'desktop'
            ? 'hover:bg-surface/35 dark:hover:bg-surface/25'
            : 'hover:border-accent/35',
      ].join(' ')}
    >
      <span
        className={[
          'flex items-center justify-center rounded-2xl border backdrop-blur-md transition-all duration-150 motion-reduce:transition-none',
          variant === 'desktop'
            ? 'h-12 w-12 group-hover:-translate-y-0.5 motion-reduce:group-hover:translate-y-0'
            : 'h-9 w-9 shrink-0 rounded-xl',
          isSelected
            ? 'border-accent/55 bg-accent/18 text-accent'
            : 'border-[var(--glass-border)] bg-[var(--glass-tile)] text-accent/90 shadow-[var(--glass-shadow)] group-hover:border-accent/35 group-hover:bg-[var(--glass-tile-hover)]',
        ].join(' ')}
      >
        <Icon className={variant === 'desktop' ? 'h-5 w-5 stroke-[1.75]' : 'h-4 w-4 stroke-[1.75]'} aria-hidden="true" />
      </span>

      <span
        className={[
          'text-[11px] font-medium leading-tight tracking-tight',
          variant === 'desktop' ? 'line-clamp-2 w-full' : 'truncate',
          isSelected ? 'text-accent' : 'text-text',
        ].join(' ')}
      >
        {label}
      </span>
    </button>
  )
}

export function DesktopFolders({ selectedId, onSelect, variant }: DesktopFoldersProps) {
  const openApp = useAppsStore((state) => state.openApp)
  const prefersReducedMotion = Boolean(useReducedMotion())

  return (
    <motion.aside
      aria-label="Project shortcuts"
      initial={prefersReducedMotion ? false : { opacity: 0, x: variant === 'desktop' ? 12 : 0, y: variant === 'mobile' ? 12 : 0 }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.22, delay: 0.21, ease: 'easeOut' }}
      className={
        variant === 'desktop'
          ? 'flex flex-col items-end gap-2'
          : 'grid grid-cols-2 gap-2.5'
      }
    >
      {PROJECT_SHORTCUTS.map((project) => (
        <FolderItem
          key={project.id}
          id={`project:${project.id}`}
          label={project.shortName}
          kind="project"
          isSelected={selectedId === `project:${project.id}`}
          onSelect={onSelect}
          onOpen={() => openApp('projects', { projectId: project.id })}
          variant={variant}
        />
      ))}

      <FolderItem
        id="file:resume"
        label="Resume.pdf"
        kind="resume"
        isSelected={selectedId === 'file:resume'}
        onSelect={onSelect}
        onOpen={() => openApp('resume')}
        variant={variant}
      />
    </motion.aside>
  )
}
