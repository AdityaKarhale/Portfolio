import { AppPlaceholder } from './AppPlaceholder'

interface ProjectsProps {
  projectId?: string
}

export function Projects({ projectId }: ProjectsProps) {
  return (
    <AppPlaceholder
      appId="projects"
      extra={
        <p className="rounded-lg border border-border/70 bg-bg/50 px-3 py-1.5 font-mono text-[11px] text-text-muted">
          selected projectId:{' '}
          <span className="font-semibold text-accent">{projectId ?? 'none'}</span>
        </p>
      }
    />
  )
}
