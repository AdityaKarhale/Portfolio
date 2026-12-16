import { ArrowLeft, CheckCircle2, ExternalLink, PanelLeftOpen } from 'lucide-react'
import { portfolio, type ProjectItem } from '../../../data/portfolio'
import { getValidHttpUrl } from '../../../utils/links'
import { Card } from '../../ui/Card'
import { Chip } from '../../ui/Chip'
import { SectionHeading } from '../../ui/SectionHeading'
import { SocialIcon } from '../../ui/SocialIcon'
import { StaggerItem, StaggerReveal } from '../../ui/StaggerReveal'
import { ActionButtons } from './ActionButtons'
import { ScreenshotGallery } from './ScreenshotGallery'

interface ProjectDetailProps {
  project: ProjectItem
  isMobile: boolean
  isSidebarCollapsed: boolean
  onExpandSidebar: () => void
  onBackMobile?: () => void
  onOpenLightbox: (images: string[], index: number) => void
}

export function ProjectDetail({
  project,
  isMobile,
  isSidebarCollapsed,
  onExpandSidebar,
  onBackMobile,
  onOpenLightbox,
}: ProjectDetailProps) {
  const validLiveUrl = getValidHttpUrl(project.liveUrl)
  const isLive = Boolean(validLiveUrl)

  return (
    <div className="mx-auto w-full max-w-[860px] space-y-6">
      {/* Top contextual controls (mobile back button or collapsed sidebar expand button) */}
      {(isMobile || isSidebarCollapsed) && (
        <div className="flex items-center justify-between gap-2">
          {isMobile && onBackMobile && (
            <button
              type="button"
              onClick={onBackMobile}
              aria-label="Back to projects list"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-3 py-1.5 text-xs font-medium text-text transition-colors hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All projects</span>
            </button>
          )}

          {!isMobile && isSidebarCollapsed && (
            <button
              type="button"
              onClick={onExpandSidebar}
              aria-label="Expand project sidebar"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-2.5 py-1.5 text-xs font-medium text-text-muted transition-colors hover:border-accent/40 hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <PanelLeftOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Projects list</span>
            </button>
          )}
        </div>
      )}

      {/* a) Screenshot area */}
      <ScreenshotGallery project={project} onOpenLightbox={onOpenLightbox} />

      {/* b) Title, status badge, tagline, stack chips */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
            {project.title}
          </h2>

          <span
            className={[
              'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium',
              isLive
                ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-600 dark:text-emerald-400'
                : 'border-[var(--glass-border)] bg-[var(--glass-tile)] text-text-muted',
            ].join(' ')}
          >
            <span
              aria-hidden="true"
              className={[
                'h-1.5 w-1.5 rounded-full',
                isLive ? 'bg-emerald-500' : 'bg-text-muted/60',
              ].join(' ')}
            />
            <span>{isLive ? 'Live' : 'Not hosted yet'}</span>
          </span>
        </div>

        <p className="text-sm leading-relaxed text-text-muted">{project.tagline}</p>

        <ul className="flex flex-wrap gap-2 pt-0.5" aria-label="Project stack">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Chip variant="accent">{tech}</Chip>
            </li>
          ))}
        </ul>
      </div>

      {/* c) Action buttons */}
      <ActionButtons project={project} />

      {/* d) What I built */}
      <section aria-label="What I built">
        <SectionHeading title="What I built" as="h3" />
        <StaggerReveal key={project.id}>
          <ul className="space-y-2.5">
            {project.bullets.map((bullet) => (
              <li key={bullet}>
                <StaggerItem>
                  <Card className="flex items-start gap-3 p-3.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <p className="text-xs leading-relaxed text-text/90 sm:text-[13px]">
                      {bullet}
                    </p>
                  </Card>
                </StaggerItem>
              </li>
            ))}
          </ul>
        </StaggerReveal>
      </section>

      {/* e) Tech used */}
      <section aria-label="Tech used">
        <SectionHeading title="Tech used" as="h3" />
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4">
          {project.stack.map((tech) => (
            <li key={tech}>
              <Card className="flex items-center justify-center px-3 py-2.5 text-center">
                <span className="font-mono text-xs font-medium text-text">
                  {tech}
                </span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      {/* f) Footer strip */}
      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-4">
        <span className="font-mono text-[11px] text-text-muted">
          @{portfolio.profile.githubUsername}
        </span>

        <a
          href={portfolio.profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="More projects on GitHub (opens in new tab)"
          className="inline-flex items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-3.5 py-2 text-xs font-medium text-text transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <SocialIcon id="github" className="h-3.5 w-3.5" />
          <span>More projects on GitHub</span>
          <ExternalLink className="h-3 w-3 text-text-muted" aria-hidden="true" />
        </a>
      </footer>
    </div>
  )
}
