import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { MOBILE_BREAKPOINT } from '../../../constants/windowDefaults'
import { portfolio } from '../../../data/portfolio'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import type { OpenAppPayload } from '../../../store/useAppsStore'
import { Lightbox } from './Lightbox'
import { ProjectDetail } from './ProjectDetail'
import { ProjectList } from './ProjectList'

interface ProjectsWindowProps {
  payload?: OpenAppPayload
}

function resolveProjectId(projectId?: string): string {
  const { projects } = portfolio
  if (projectId) {
    const match = projects.find((project) => project.id === projectId)
    if (match) return match.id
  }
  return projects[0].id
}

export function ProjectsWindow({ payload }: ProjectsWindowProps) {
  const { projects } = portfolio
  const isMobile = !useMediaQuery(`(min-width: ${MOBILE_BREAKPOINT}px)`)
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [prevPayload, setPrevPayload] = useState<OpenAppPayload | undefined>(payload)
  const [selectedId, setSelectedId] = useState<string>(() =>
    resolveProjectId(payload?.projectId),
  )
  const [mobileView, setMobileView] = useState<'list' | 'detail'>(() =>
    payload?.projectId ? 'detail' : 'list',
  )
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [lightbox, setLightbox] = useState<{
    images: string[]
    index: number
    title: string
  } | null>(null)

  // Live-update selection whenever openApp payload changes (e.g. desktop folder double-click)
  if (payload !== prevPayload) {
    setPrevPayload(payload)
    setSelectedId(resolveProjectId(payload?.projectId))
    if (payload?.projectId) {
      setMobileView('detail')
    }
    setLightbox(null)
  }

  const selectedProject =
    projects.find((project) => project.id === selectedId) ?? projects[0]

  if (!selectedProject) {
    return null
  }

  const handleOpenLightbox = (images: string[], index: number) => {
    setLightbox({ images, index, title: selectedProject.shortName })
  }

  if (isMobile) {
    return (
      <div className="relative h-full w-full overflow-hidden">
        <AnimatePresence mode="wait" initial={false}>
          {mobileView === 'list' ? (
            <motion.div
              key="mobile-list"
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -16 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.16, ease: 'easeOut' }}
              className="h-full w-full"
            >
              <ProjectList
                projects={projects}
                selectedId={selectedProject.id}
                onSelect={(id) => {
                  setSelectedId(id)
                  setMobileView('detail')
                }}
                variant="mobile"
              />
            </motion.div>
          ) : (
            <motion.div
              key={`mobile-detail-${selectedProject.id}`}
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 16 }}
              transition={{ duration: prefersReducedMotion ? 0.1 : 0.16, ease: 'easeOut' }}
              className="window-scroll h-full w-full overflow-y-auto p-4"
            >
              <ProjectDetail
                project={selectedProject}
                isMobile
                isSidebarCollapsed={false}
                onExpandSidebar={() => {}}
                onBackMobile={() => setMobileView('list')}
                onOpenLightbox={handleOpenLightbox}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <Lightbox
          images={lightbox?.images ?? []}
          initialIndex={lightbox?.index ?? 0}
          isOpen={lightbox !== null}
          title={lightbox?.title ?? selectedProject.shortName}
          onClose={() => setLightbox(null)}
        />
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full overflow-hidden">
      {!isSidebarCollapsed && (
        <aside
          aria-label="Projects list"
          className="h-full w-[260px] shrink-0 border-r border-border/70 bg-bg/20"
        >
          <ProjectList
            projects={projects}
            selectedId={selectedProject.id}
            onSelect={(id) => setSelectedId(id)}
            variant="sidebar"
            onCollapseSidebar={() => setIsSidebarCollapsed(true)}
          />
        </aside>
      )}

      <div className="window-scroll h-full flex-1 overflow-y-auto p-5 sm:p-6">
        <ProjectDetail
          project={selectedProject}
          isMobile={false}
          isSidebarCollapsed={isSidebarCollapsed}
          onExpandSidebar={() => setIsSidebarCollapsed(false)}
          onOpenLightbox={handleOpenLightbox}
        />
      </div>

      <Lightbox
        images={lightbox?.images ?? []}
        initialIndex={lightbox?.index ?? 0}
        isOpen={lightbox !== null}
        title={lightbox?.title ?? selectedProject.shortName}
        onClose={() => setLightbox(null)}
      />
    </div>
  )
}
