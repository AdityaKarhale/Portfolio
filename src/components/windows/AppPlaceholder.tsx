import type { ReactNode } from 'react'
import type { AppId } from '../../data/portfolio'
import { getAppDefinition } from '../../store/useAppsStore'

interface AppPlaceholderProps {
  appId: AppId
  extra?: ReactNode
}

export function AppPlaceholder({ appId, extra }: AppPlaceholderProps) {
  const { title, icon: Icon } = getAppDefinition(appId)

  return (
    <div className="flex h-full min-h-[180px] flex-col items-center justify-center gap-3 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/12 text-accent">
        <Icon className="h-6 w-6 stroke-[1.75]" aria-hidden="true" />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-semibold tracking-tight text-text">{title}</h3>
        <p className="font-mono text-xs text-text-muted">Content coming soon</p>
      </div>
      {extra}
    </div>
  )
}
