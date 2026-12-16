import { BookOpen, GraduationCap, MapPin, Target } from 'lucide-react'
import { portfolio } from '../../data/portfolio'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'

export function Education() {
  const { education, skills, currentlyBuilding } = portfolio
  const coreFoundations =
    skills.find((category) => category.id === 'concepts')?.items ?? []

  return (
    <div className="mx-auto w-full max-w-3xl">
      <StaggerReveal className="space-y-6">
        <StaggerItem>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight text-text">
              Academic Background
            </h2>
            <p className="text-xs text-text-muted">
              Undergraduate engineering education and core computer science foundations.
            </p>
          </div>
        </StaggerItem>

        {/* Vertical Timeline */}
        <StaggerItem>
          <section aria-label="Education timeline">
            <ul className="relative space-y-4 pl-6 sm:pl-8">
              {/* Vertical rail */}
              <span
                aria-hidden="true"
                className="absolute top-3 bottom-3 left-[15px] w-px bg-gradient-to-b from-accent/60 via-border to-transparent sm:left-[19px]"
              />

              {education.map((entry) => (
                <li key={entry.degree} className="relative">
                  {/* Timeline GraduationCap node */}
                  <span
                    aria-hidden="true"
                    className="absolute top-4 -left-6 flex h-8 w-8 items-center justify-center rounded-xl border border-accent/40 bg-surface text-accent shadow-xs sm:-left-8 sm:h-10 sm:w-10"
                  >
                    <GraduationCap className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>

                  <Card className="p-5">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div className="space-y-1.5">
                        <span className="inline-flex items-center rounded-full border border-accent/35 bg-accent/12 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                          Expected graduation {entry.graduationYear}
                        </span>

                        <h3 className="pt-1 text-base font-semibold tracking-tight text-text sm:text-lg">
                          {entry.degree}
                        </h3>

                        <p className="text-sm font-medium text-text/90">
                          {entry.institution}
                        </p>

                        <p className="inline-flex items-center gap-1.5 text-xs text-text-muted">
                          <MapPin className="h-3.5 w-3.5 shrink-0 text-accent/80" aria-hidden="true" />
                          <span>{entry.location}</span>
                        </p>
                      </div>

                      {/* CGPA Tile */}
                      <div className="flex shrink-0 flex-row items-center gap-2 self-start rounded-xl border border-accent/30 bg-accent/10 px-4 py-2.5 sm:flex-col sm:items-end sm:gap-0.5">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                          CGPA
                        </span>
                        <span className="font-mono text-xl font-semibold tracking-tight text-accent">
                          {entry.cgpa}
                        </span>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          </section>
        </StaggerItem>

        {/* Core foundations & Focus areas */}
        <StaggerItem>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <section aria-label="Core foundations">
              <Card className="h-full">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                    <BookOpen className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-text">
                    Core foundations
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {coreFoundations.map((concept) => (
                    <li key={concept}>
                      <Chip>{concept}</Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>

            <section aria-label="Focus areas">
              <Card highlighted className="h-full">
                <div className="mb-3 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/30 bg-accent/15 text-accent">
                    <Target className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                  </span>
                  <h3 className="text-sm font-semibold tracking-tight text-text">
                    Focus areas
                  </h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {currentlyBuilding.map((topic) => (
                    <li key={topic}>
                      <Chip variant="accent">{topic}</Chip>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          </div>
        </StaggerItem>
      </StaggerReveal>
    </div>
  )
}
