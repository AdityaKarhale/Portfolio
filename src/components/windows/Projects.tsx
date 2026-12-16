import type { OpenAppPayload } from '../../store/useAppsStore'
import { ProjectsWindow } from './projects/ProjectsWindow'

interface ProjectsProps {
  payload?: OpenAppPayload
}

export function Projects({ payload }: ProjectsProps) {
  return <ProjectsWindow payload={payload} />
}
