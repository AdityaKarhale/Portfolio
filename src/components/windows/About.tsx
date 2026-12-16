import { Clock, Compass, Download, MapPin, Sparkles, Users } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { Card } from '../ui/Card'
import { SectionHeading } from '../ui/SectionHeading'
import { SocialIcon } from '../ui/SocialIcon'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'

const SOFT_SKILL_ICONS = [Users, Clock, Sparkles, Compass] as const

export function About() {
  const { profile, education, skills, projects } = portfolio

  const languagesCount =
    skills.find((category) => category.id === 'languages')?.items.length ?? 0
  const databasesCount =
    skills.find((category) => category.id === 'databases')?.items.length ?? 0
  const graduationYear = education[0]?.graduationYear

  const quickFacts = [
    { label: 'Projects Built', value: String(projects.length) },
    { label: 'Languages', value: String(languagesCount) },
    { label: 'Databases', value: String(databasesCount) },
    { label: 'Graduation', value: graduationYear ? String(graduationYear) : '—' },
  ]

  return (
    <div className="mx-auto w-full max-w-3xl">
      <StaggerReveal className="space-y-6">
        {/* Top identity header */}
        <StaggerItem>
          <Card className="p-5">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
              <div
                aria-hidden="true"
                className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent/35 bg-gradient-to-br from-accent/30 via-accent/12 to-transparent font-mono text-2xl font-semibold text-accent shadow-sm sm:h-20 sm:w-20 sm:text-3xl"
              >
                {profile.initials}
              </div>

              <div className="min-w-0 space-y-1.5">
                <h2 className="text-xl font-semibold tracking-tight text-text sm:text-2xl">
                  {profile.name}
                </h2>
                <p className="font-mono text-xs text-accent sm:text-sm">
                  {profile.subtitle}
                </p>
                <p className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-accent/80" aria-hidden="true" />
                  <span>{profile.location}</span>
                </p>
              </div>
            </div>

            <p className="mt-4 border-t border-border/70 pt-4 text-sm leading-relaxed text-text-muted">
              {profile.objective}
            </p>
          </Card>
        </StaggerItem>

        {/* Quick facts */}
        <StaggerItem>
          <section aria-label="Quick facts">
            <SectionHeading title="Quick facts" as="h3" />
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {quickFacts.map((fact) => (
                <li key={fact.label}>
                  <Card className="flex flex-col gap-1 p-3.5">
                    <span className="font-mono text-xl font-semibold tracking-tight text-text">
                      {fact.value}
                    </span>
                    <span className="text-[11px] font-medium text-text-muted">
                      {fact.label}
                    </span>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </StaggerItem>

        {/* How I work (soft skills) */}
        <StaggerItem>
          <section aria-label="How I work">
            <SectionHeading title="How I work" as="h3" />
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {profile.softSkills.map((skill, index) => {
                const Icon = SOFT_SKILL_ICONS[index % SOFT_SKILL_ICONS.length]
                return (
                  <li key={skill}>
                    <Card className="flex h-full items-start gap-3 p-3.5">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                        <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                      </span>
                      <p className="text-xs leading-relaxed text-text/90 sm:text-[13px]">
                        {skill}
                      </p>
                    </Card>
                  </li>
                )
              })}
            </ul>
          </section>
        </StaggerItem>

        {/* Footer links + Resume download */}
        <StaggerItem>
          <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-4">
            <div className="flex flex-wrap items-center gap-2">
              {profile.links.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in new tab)`}
                  className={[
                    'inline-flex items-center gap-2 rounded-xl border border-[var(--glass-border)]',
                    'bg-[var(--glass-tile)] px-3 py-2 text-xs font-medium text-text',
                    'transition-colors duration-150 hover:border-accent/40 hover:text-accent',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                  ].join(' ')}
                >
                  <SocialIcon id={link.id} className="h-3.5 w-3.5" />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>

            <a
              href={profile.resumeUrl}
              download={profile.resumeFilename}
              aria-label="Download Resume PDF"
              className={[
                'inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2 text-xs font-medium',
                'text-white dark:text-slate-950 transition-all duration-150 hover:brightness-110',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
              ].join(' ')}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </footer>
        </StaggerItem>
      </StaggerReveal>
    </div>
  )
}
