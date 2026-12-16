import { ExternalLink } from 'lucide-react'
import { useEffect, useState, type RefObject } from 'react'
import { portfolio } from '../../../data/portfolio'

const { profile } = portfolio
import { DraggableWidget } from './DraggableWidget'

interface GitHubWidgetProps {
  constraintsRef: RefObject<HTMLDivElement | null>
  isDraggable: boolean
  delay?: number
}

interface ContributionDay {
  date: string
  count: number
  level: number
}

interface GitHubCacheData {
  publicRepos: number | null
  followers: number | null
  contributions: ContributionDay[] | null
  totalContributions: number | null
}

const GITHUB_CACHE_KEY = 'portfolio-github-cache-v1'

const LEVEL_CLASSES = [
  'bg-text/8',
  'bg-accent/25',
  'bg-accent/45',
  'bg-accent/70',
  'bg-accent',
] as const

function readCache(): GitHubCacheData | null {
  try {
    const raw = window.sessionStorage.getItem(GITHUB_CACHE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as GitHubCacheData
  } catch {
    return null
  }
}

function writeCache(data: GitHubCacheData) {
  try {
    window.sessionStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify(data))
  } catch {
    // Ignore storage errors
  }
}

export function GitHubWidget({
  constraintsRef,
  isDraggable,
  delay,
}: GitHubWidgetProps) {
  const [data, setData] = useState<GitHubCacheData | null>(() => readCache())
  const [loading, setLoading] = useState<boolean>(() => readCache() === null)

  useEffect(() => {
    if (readCache()) return

    let cancelled = false

    async function fetchGitHubStats() {
      let publicRepos: number | null = null
      let followers: number | null = null
      let contributions: ContributionDay[] | null = null
      let totalContributions: number | null = null

      const [userResult, contribResult] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${profile.githubUsername}`),
        fetch(
          `https://github-contributions-api.jogruber.de/v4/${profile.githubUsername}?y=last`,
        ),
      ])

      if (userResult.status === 'fulfilled' && userResult.value.ok) {
        try {
          const userJson = (await userResult.value.json()) as {
            public_repos?: unknown
            followers?: unknown
          }
          if (typeof userJson.public_repos === 'number') {
            publicRepos = userJson.public_repos
          }
          if (typeof userJson.followers === 'number') {
            followers = userJson.followers
          }
        } catch {
          // Ignore malformed JSON
        }
      }

      if (contribResult.status === 'fulfilled' && contribResult.value.ok) {
        try {
          const contribJson = (await contribResult.value.json()) as {
            total?: { lastYear?: unknown }
            contributions?: unknown
          }
          if (Array.isArray(contribJson.contributions)) {
            const validDays = contribJson.contributions.filter(
              (item): item is ContributionDay =>
                typeof item === 'object' &&
                item !== null &&
                typeof (item as ContributionDay).date === 'string' &&
                typeof (item as ContributionDay).count === 'number' &&
                typeof (item as ContributionDay).level === 'number',
            )
            if (validDays.length > 0) {
              contributions = validDays
              if (typeof contribJson.total?.lastYear === 'number') {
                totalContributions = contribJson.total.lastYear
              } else {
                totalContributions = validDays.reduce((sum, day) => sum + day.count, 0)
              }
            }
          }
        } catch {
          // Ignore malformed JSON
        }
      }

      if (cancelled) return

      const nextData: GitHubCacheData = {
        publicRepos,
        followers,
        contributions,
        totalContributions,
      }
      setData(nextData)
      setLoading(false)

      if (publicRepos !== null || contributions !== null) {
        writeCache(nextData)
      }
    }

    void fetchGitHubStats()

    return () => {
      cancelled = true
    }
  }, [])

  const recentDays = data?.contributions ? data.contributions.slice(-112) : null
  const weeks: ContributionDay[][] = []
  if (recentDays) {
    for (let i = 0; i < recentDays.length; i += 7) {
      weeks.push(recentDays.slice(i, i + 7))
    }
  }

  const hasHeatmap = Boolean(weeks.length > 0 && data?.totalContributions !== null)

  return (
    <DraggableWidget
      constraintsRef={constraintsRef}
      isDraggable={isDraggable}
      delay={delay}
      ariaLabel="GitHub activity widget"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-semibold tracking-tight text-text">GitHub</h2>
          <span className="font-mono text-[10px] text-text-muted">
            @{profile.githubUsername}
          </span>
        </div>

        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View profile on GitHub"
          onPointerDown={(event) => event.stopPropagation()}
          className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-medium text-accent transition-colors hover:bg-accent/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <span>View on GitHub</span>
          <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
        </a>
      </div>

      {loading ? (
        <div
          className="space-y-2 animate-pulse motion-reduce:animate-none"
          aria-label="Loading GitHub stats"
        >
          <div className="flex gap-3">
            <div className="h-[16px] w-20 rounded bg-text/10" />
            <div className="h-[16px] w-20 rounded bg-text/10" />
          </div>
          <div className="flex justify-between gap-[3px] pt-0.5">
            {Array.from({ length: 16 }).map((_, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-[3px]">
                {Array.from({ length: 7 }).map((__, rowIdx) => (
                  <span key={rowIdx} className="h-2.5 w-2.5 rounded-[2px] bg-text/10" />
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          {/* Stats row: only real numbers, never fabricated */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px]">
            {data?.publicRepos !== null && data?.publicRepos !== undefined && (
              <span className="text-text-muted">
                <strong className="font-semibold text-text">{data.publicRepos}</strong>{' '}
                repos
              </span>
            )}
            {hasHeatmap && data?.followers !== null && data?.followers !== undefined && (
              <span className="text-text-muted">
                <strong className="font-semibold text-text">{data.followers}</strong>{' '}
                followers
              </span>
            )}
            {hasHeatmap && (
              <span className="text-text-muted">
                <strong className="font-semibold text-accent">
                  {data?.totalContributions}
                </strong>{' '}
                last year
              </span>
            )}
          </div>

          {/* Heatmap grid when contributions API succeeded */}
          {hasHeatmap ? (
            <div
              className="flex justify-between gap-[3px] pt-0.5"
              aria-label="Recent GitHub contributions heatmap"
            >
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[3px]">
                  {week.map((day) => {
                    const levelIndex = Math.min(Math.max(day.level, 0), 4)
                    return (
                      <span
                        key={day.date}
                        title={`${day.date}: ${day.count} contributions`}
                        className={`h-2.5 w-2.5 rounded-[2px] ${LEVEL_CLASSES[levelIndex]}`}
                      />
                    )
                  })}
                </div>
              ))}
            </div>
          ) : (
            data?.publicRepos === null && (
              <p className="text-[11px] text-text-muted">
                Unable to load live GitHub stats right now.
              </p>
            )
          )}
        </div>
      )}
    </DraggableWidget>
  )
}
