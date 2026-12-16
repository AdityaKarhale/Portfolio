import { Check, Copy } from 'lucide-react'
import type { ReactNode } from 'react'
import { Card } from '../../ui/Card'

interface ContactCardProps {
  icon: ReactNode
  label: string
  value: string
  action?: {
    label: string
    href: string
    external?: boolean
    icon: ReactNode
    ariaLabel: string
  }
  onCopy?: () => void
  isCopied?: boolean
  className?: string
}

export function ContactCard({
  icon,
  label,
  value,
  action,
  onCopy,
  isCopied = false,
  className = '',
}: ContactCardProps) {
  return (
    <Card className={`flex h-full flex-col justify-between gap-4 p-4 ${className}`}>
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/12 text-accent">
          {icon}
        </span>

        <div className="min-w-0 space-y-0.5">
          <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-text-muted">
            {label}
          </h3>
          <p className="break-all text-sm font-medium text-text">{value}</p>
        </div>
      </div>

      {(action || onCopy) && (
        <div className="flex flex-wrap items-center gap-2 border-t border-border/70 pt-3">
          {action && (
            <a
              href={action.href}
              target={action.external ? '_blank' : undefined}
              rel={action.external ? 'noopener noreferrer' : undefined}
              aria-label={action.ariaLabel}
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950 transition-all duration-150 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
            >
              {action.icon}
              <span>{action.label}</span>
            </a>
          )}

          {onCopy && (
            <button
              type="button"
              onClick={onCopy}
              aria-label={isCopied ? `${label} copied` : `Copy ${label}`}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-bg/45 px-3 py-1.5 text-xs font-medium text-text transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {isCopied ? (
                <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              ) : (
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isCopied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
        </div>
      )}
    </Card>
  )
}
