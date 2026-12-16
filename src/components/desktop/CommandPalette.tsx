import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  Download,
  ExternalLink,
  Mail,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { portfolio } from '../../data/portfolio'

const { profile } = portfolio
import { useAppsStore } from '../../store/useAppsStore'
import { useThemeStore } from '../../store/useThemeStore'
import { Z_INDEX } from '../../styles/zIndex'
import { ProjectIcon } from '../windows/projects/projectIcons'

interface CommandPaletteProps {
  isOpen: boolean
  onClose: () => void
}

interface CommandAction {
  id: string
  label: string
  hint: string
  icon: ReactNode
  keywords: string
  run: () => void
}

export function CommandPalette({ isOpen, onClose }: CommandPaletteProps) {
  const apps = useAppsStore((state) => state.apps)
  const openApp = useAppsStore((state) => state.openApp)
  const theme = useThemeStore((state) => state.theme)
  const toggleTheme = useThemeStore((state) => state.toggleTheme)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLUListElement>(null)

  const actions = useMemo<CommandAction[]>(() => {
    const appActions: CommandAction[] = apps.map((app) => {
      const Icon = app.icon
      return {
        id: `app-${app.id}`,
        label: `Open ${app.title}`,
        hint: 'App',
        keywords: `${app.title} ${app.id} open app`,
        icon: <Icon className="h-4 w-4" aria-hidden="true" />,
        run: () => openApp(app.id),
      }
    })

    const projectActions: CommandAction[] = portfolio.projects.map((project) => ({
      id: `project-${project.id}`,
      label: `Project: ${project.shortName}`,
      hint: 'Project',
      keywords: `${project.title} ${project.shortName} ${project.stack.join(' ')} project`,
      icon: <ProjectIcon projectId={project.id} className="h-4 w-4" />,
      run: () => openApp('projects', { projectId: project.id }),
    }))

    const linkActions: CommandAction[] = profile.links.map((link) => ({
      id: `link-${link.id}`,
      label: link.id === 'email' ? 'Email Me' : `Open ${link.label}`,
      hint: link.id === 'email' ? 'Mail' : 'External',
      keywords: `${link.label} ${link.href} contact`,
      icon:
        link.id === 'email' ? (
          <Mail className="h-4 w-4" aria-hidden="true" />
        ) : (
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        ),
      run: () => {
        window.open(link.href, '_blank', 'noopener,noreferrer')
      },
    }))

    return [
      ...appActions,
      ...projectActions,
      ...linkActions,
      {
        id: 'download-resume',
        label: 'Download Resume',
        hint: 'PDF',
        keywords: 'resume cv pdf download',
        icon: <Download className="h-4 w-4" aria-hidden="true" />,
        run: () => {
          const anchor = document.createElement('a')
          anchor.href = profile.resumeUrl
          anchor.download = profile.resumeFilename
          anchor.click()
        },
      },
      {
        id: 'toggle-theme',
        label: 'Toggle Theme',
        hint: theme === 'dark' ? 'Light' : 'Dark',
        keywords: 'theme dark light mode appearance',
        icon:
          theme === 'dark' ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          ),
        run: () => toggleTheme(),
      },
    ]
  }, [apps, openApp, theme, toggleTheme])

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase()
    if (!trimmed) return actions
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(trimmed) ||
        action.keywords.toLowerCase().includes(trimmed),
    )
  }, [actions, query])

  useEffect(() => {
    if (!isOpen) return
    const frame = window.requestAnimationFrame(() => {
      inputRef.current?.focus()
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const activeEl = listRef.current?.children[activeIndex] as HTMLElement | undefined
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, isOpen])

  const handleClose = () => {
    setQuery('')
    setActiveIndex(0)
    onClose()
  }

  const executeAction = (action: CommandAction | undefined) => {
    if (!action) return
    action.run()
    handleClose()
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
          onClick={handleClose}
          style={{ zIndex: Z_INDEX.OVERLAYS }}
          className="fixed inset-0 flex items-start justify-center bg-black/35 px-4 pt-20 sm:pt-28 backdrop-blur-xs"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: 'easeOut' }}
            onClick={(event) => event.stopPropagation()}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.preventDefault()
                handleClose()
              } else if (event.key === 'ArrowDown') {
                event.preventDefault()
                if (filtered.length > 0) {
                  setActiveIndex((idx) => (idx + 1) % filtered.length)
                }
              } else if (event.key === 'ArrowUp') {
                event.preventDefault()
                if (filtered.length > 0) {
                  setActiveIndex((idx) => (idx - 1 + filtered.length) % filtered.length)
                }
              } else if (event.key === 'Enter') {
                event.preventDefault()
                executeAction(filtered[activeIndex])
              }
            }}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-surface)] shadow-[var(--glass-shadow)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2.5 border-b border-border/70 px-4 py-3">
              <Search className="h-4 w-4 shrink-0 text-text-muted" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value)
                  setActiveIndex(0)
                }}
                placeholder="Type a command or search..."
                aria-label="Search commands"
                className="w-full bg-transparent text-sm text-text placeholder:text-text-muted outline-none"
              />
              <kbd className="rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-text-muted">
                ESC
              </kbd>
            </div>

            <ul
              ref={listRef}
              role="listbox"
              aria-label="Command actions"
              className="max-h-72 overflow-y-auto p-2"
            >
              {filtered.length === 0 ? (
                <li className="px-3 py-6 text-center text-xs text-text-muted">
                  No matching commands found.
                </li>
              ) : (
                filtered.map((action, index) => {
                  const isActive = index === activeIndex
                  return (
                    <li key={action.id} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onMouseEnter={() => setActiveIndex(index)}
                        onClick={() => executeAction(action)}
                        className={[
                          'flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2 text-left text-xs transition-colors',
                          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                          isActive
                            ? 'bg-accent/15 text-accent'
                            : 'text-text hover:bg-text/5',
                        ].join(' ')}
                      >
                        <span className="flex items-center gap-2.5">
                          <span className={isActive ? 'text-accent' : 'text-text-muted'}>
                            {action.icon}
                          </span>
                          <span className="font-medium">{action.label}</span>
                        </span>
                        <span className="font-mono text-[10px] text-text-muted">
                          {action.hint}
                        </span>
                      </button>
                    </li>
                  )
                })
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
