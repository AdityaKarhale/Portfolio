import { ExternalLink } from 'lucide-react'
import type { ProjectItem } from '../../../data/portfolio'
import { getValidHttpUrl } from '../../../utils/links'
import { SocialIcon } from '../../ui/SocialIcon'

interface ActionButtonsProps {
  project: ProjectItem
}

export function ActionButtons({ project }: ActionButtonsProps) {
  const validLiveUrl = getValidHttpUrl(project.liveUrl)
  const validGithubUrl = getValidHttpUrl(project.githubUrl)

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-3">
        {validLiveUrl ? (
          <a
            href={validLiveUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${project.shortName} live demo (opens in new tab)`}
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-medium text-white dark:text-slate-950 transition-all duration-150 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live Demo</span>
          </a>
        ) : (
          <button
            type="button"
            aria-disabled="true"
            title="Live demo coming soon"
            onClick={(event) => event.preventDefault()}
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-4 py-2 text-xs font-medium text-text-muted opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Live demo coming soon</span>
          </button>
        )}

        {validGithubUrl ? (
          <a
            href={validGithubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${project.shortName} source code on GitHub (opens in new tab)`}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-4 py-2 text-xs font-medium text-text transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <SocialIcon id="github" className="h-3.5 w-3.5" />
            <span>View Source</span>
          </a>
        ) : (
          <button
            type="button"
            aria-disabled="true"
            title="Source link coming soon"
            onClick={(event) => event.preventDefault()}
            className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-4 py-2 text-xs font-medium text-text-muted opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <SocialIcon id="github" className="h-3.5 w-3.5" />
            <span>Source link coming soon</span>
          </button>
        )}
      </div>

      {!validLiveUrl && project.liveNote && (
        <p className="font-mono text-[11px] text-text-muted">{project.liveNote}</p>
      )}
    </div>
  )
}
