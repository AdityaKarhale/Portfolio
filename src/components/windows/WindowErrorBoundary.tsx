import { AlertTriangle } from 'lucide-react'
import { Component, type ReactNode } from 'react'

interface WindowErrorBoundaryProps {
  children: ReactNode
}

interface WindowErrorBoundaryState {
  hasError: boolean
}

export class WindowErrorBoundary extends Component<
  WindowErrorBoundaryProps,
  WindowErrorBoundaryState
> {
  state: WindowErrorBoundaryState = { hasError: false }

  static getDerivedStateFromError(): WindowErrorBoundaryState {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="flex h-full min-h-[180px] flex-col items-center justify-center gap-3 p-6 text-center"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/12 text-red-500">
            <AlertTriangle className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm font-medium text-text">
            Something went wrong. Close and reopen this window
          </p>
        </div>
      )
    }

    return this.props.children
  }
}
