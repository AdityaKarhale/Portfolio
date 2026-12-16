import { Download, ExternalLink, FileText } from 'lucide-react'
import { useEffect, useState } from 'react'
import { MOBILE_BREAKPOINT } from '../../../constants/windowDefaults'
import { portfolio } from '../../../data/portfolio'
import { useMediaQuery } from '../../../hooks/useMediaQuery'
import { Card } from '../../ui/Card'

type PdfStatus = 'checking' | 'ready' | 'unavailable'

export function ResumeWindow() {
  const { profile } = portfolio
  const isWideViewport = useMediaQuery(`(min-width: ${MOBILE_BREAKPOINT}px)`)
  const isCoarsePointer = useMediaQuery('(pointer: coarse)')
  const hasFinePointer = useMediaQuery('(pointer: fine)')

  const isTouchOnly = isCoarsePointer && !hasFinePointer
  const shouldEmbedPdf = isWideViewport && !isTouchOnly

  const [pdfStatus, setPdfStatus] = useState<PdfStatus>(() =>
    shouldEmbedPdf ? 'checking' : 'unavailable',
  )
  const [iframeLoaded, setIframeLoaded] = useState(false)

  useEffect(() => {
    if (!shouldEmbedPdf) return

    let cancelled = false

    async function verifyPdf() {
      try {
        const res = await fetch(profile.resumeUrl, { method: 'HEAD' })
        if (cancelled) return
        const contentType = res.headers.get('content-type') ?? ''
        // Treat HTML SPA fallback as missing PDF
        if (!res.ok || contentType.includes('text/html')) {
          setPdfStatus('unavailable')
          return
        }
        setPdfStatus('ready')
      } catch {
        if (!cancelled) {
          setPdfStatus('unavailable')
        }
      }
    }

    void verifyPdf()
    return () => {
      cancelled = true
    }
  }, [profile.resumeUrl, shouldEmbedPdf])

  const effectiveStatus: PdfStatus = shouldEmbedPdf ? pdfStatus : 'unavailable'

  return (
    <div className="flex h-full w-full flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-bg/25 px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileText className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
          <span className="truncate font-mono text-xs font-medium text-text">
            {profile.resumeFilename}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={profile.resumeUrl}
            download={profile.resumeFilename}
            aria-label="Download resume PDF"
            className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-3 py-1.5 text-xs font-medium text-white dark:text-slate-950 transition-all duration-150 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download</span>
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open resume in new tab"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)] px-3 py-1.5 text-xs font-medium text-text transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open in new tab</span>
          </a>
        </div>
      </div>

      {/* Body */}
      {shouldEmbedPdf && effectiveStatus !== 'unavailable' ? (
        <div className="relative flex-1 bg-bg/35">
          {(effectiveStatus === 'checking' || !iframeLoaded) && (
            <div
              aria-label="Loading resume preview"
              className="absolute inset-0 flex flex-col gap-3 p-6 animate-pulse motion-reduce:animate-none"
            >
              <div className="h-5 w-48 rounded bg-text/10" />
              <div className="h-4 w-full rounded bg-text/8" />
              <div className="h-4 w-5/6 rounded bg-text/8" />
              <div className="mt-2 flex-1 rounded-2xl bg-text/8" />
            </div>
          )}

          {effectiveStatus === 'ready' && (
            <iframe
              src={`${profile.resumeUrl}#toolbar=0&navpanes=0`}
              title={`${profile.name} Resume PDF`}
              onLoad={() => setIframeLoaded(true)}
              onError={() => setPdfStatus('unavailable')}
              className="h-full w-full border-0"
            />
          )}
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center p-5 sm:p-6">
          <Card className="w-full max-w-md space-y-5 p-6 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-accent/35 bg-accent/12 text-accent">
              <FileText className="h-7 w-7 stroke-[1.75]" aria-hidden="true" />
            </div>

            <div className="space-y-1.5">
              <h2 className="font-mono text-sm font-semibold text-text break-all">
                {profile.resumeFilename}
              </h2>
              <p className="text-xs leading-relaxed text-text-muted">
                {shouldEmbedPdf
                  ? 'Inline preview is unavailable in this browser. Use the buttons below to view or download the PDF.'
                  : 'Download or open the resume PDF in a new tab for the clearest reading experience on mobile.'}
              </p>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row sm:justify-center">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                aria-label="Download resume PDF"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs font-medium text-white dark:text-slate-950 transition-all duration-150 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download PDF</span>
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open resume PDF in new tab"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--glass-border)] bg-bg/45 px-4 py-2.5 text-xs font-medium text-text transition-colors duration-150 hover:border-accent/40 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open in new tab</span>
              </a>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
