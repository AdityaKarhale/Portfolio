import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import {
  Code2,
  Cpu,
  Database,
  Search,
  Server,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import {
  portfolio,
  type SkillCategoryId,
  type SkillIconName,
} from '../../data/portfolio'
import { Card } from '../ui/Card'
import { Chip } from '../ui/Chip'
import { SectionHeading } from '../ui/SectionHeading'
import { StaggerItem, StaggerReveal } from '../ui/StaggerReveal'

const SKILL_ICON_MAP: Record<SkillIconName, LucideIcon> = {
  Code2,
  Database,
  Server,
  Cpu,
  Wrench,
}

type FilterValue = 'all' | SkillCategoryId

export function Skills() {
  const { skills, currentlyBuilding } = portfolio
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [selectedCategory, setSelectedCategory] = useState<FilterValue>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filterTabs: { id: FilterValue; label: string }[] = [
    { id: 'all', label: 'All' },
    ...skills.map((category) => ({
      id: category.id,
      label: category.filterLabel,
    })),
  ]

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return skills
      .filter(
        (category) =>
          selectedCategory === 'all' || category.id === selectedCategory,
      )
      .map((category) => {
        const items = query
          ? category.items.filter((item) => item.toLowerCase().includes(query))
          : category.items

        return {
          ...category,
          items,
        }
      })
      .filter((category) => category.items.length > 0)
  }, [searchQuery, selectedCategory, skills])

  return (
    <div className="mx-auto w-full max-w-3xl">
      <StaggerReveal className="space-y-5">
        {/* Header: Search + Segmented Category Filter */}
        <StaggerItem>
          <div className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-lg font-semibold tracking-tight text-text">
                  Technical Skills
                </h2>
                <p className="text-xs text-text-muted">
                  Core languages, databases, frameworks, and tools.
                </p>
              </div>

              <div className="relative w-full sm:w-60">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-text-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Filter skills..."
                  aria-label="Filter skills"
                  className={[
                    'w-full rounded-xl border border-[var(--glass-border)] bg-[var(--glass-tile)]',
                    'py-1.5 pr-8 pl-8 text-xs text-text placeholder:text-text-muted',
                    'outline-none transition-colors focus:border-accent/50 focus:ring-2 focus:ring-accent/30',
                  ].join(' ')}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear skill search"
                    className="absolute top-1/2 right-2 -translate-y-1/2 rounded-md p-0.5 text-text-muted hover:text-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div
              role="group"
              aria-label="Filter skills by category"
              className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--glass-border)] bg-[var(--glass-tile)] p-1.5"
            >
              {filterTabs.map((tab) => {
                const isActive = selectedCategory === tab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id)}
                    aria-pressed={isActive}
                    className={[
                      'rounded-xl px-3 py-1.5 text-xs font-medium transition-colors duration-150',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                      isActive
                        ? 'bg-accent text-white dark:text-slate-950 shadow-xs'
                        : 'text-text-muted hover:bg-text/6 hover:text-text',
                    ].join(' ')}
                  >
                    {tab.label}
                  </button>
                )
              })}
            </div>
          </div>
        </StaggerItem>

        {/* Filtered skill categories */}
        <StaggerItem>
          <LayoutGroup>
            {filteredCategories.length === 0 ? (
              <Card className="py-8 text-center">
                <p className="text-sm font-medium text-text">
                  No skills match "{searchQuery.trim()}"
                </p>
                <p className="mt-1 text-xs text-text-muted">
                  Try another keyword or clear the category filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('')
                    setSelectedCategory('all')
                  }}
                  className="mt-3 rounded-xl border border-accent/35 bg-accent/12 px-3 py-1.5 text-xs font-medium text-accent transition-colors hover:bg-accent/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Reset filters
                </button>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {filteredCategories.map((category) => {
                    const Icon = SKILL_ICON_MAP[category.iconName]
                    return (
                      <motion.section
                        key={category.id}
                        layout={!prefersReducedMotion}
                        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                        transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
                        aria-label={category.label}
                      >
                        <Card className="h-full">
                          <div className="mb-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                              <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                                <Icon className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />
                              </span>
                              <h3 className="text-sm font-semibold tracking-tight text-text">
                                {category.label}
                              </h3>
                            </div>
                            <span className="rounded-md bg-text/6 px-2 py-0.5 font-mono text-[11px] text-text-muted">
                              {category.items.length}
                            </span>
                          </div>

                          <ul className="flex flex-wrap gap-2">
                            {category.items.map((item) => (
                              <motion.li
                                key={item}
                                layout={!prefersReducedMotion}
                                transition={{ duration: prefersReducedMotion ? 0 : 0.16 }}
                              >
                                <Chip>{item}</Chip>
                              </motion.li>
                            ))}
                          </ul>
                        </Card>
                      </motion.section>
                    )
                  })}
                </AnimatePresence>
              </div>
            )}
          </LayoutGroup>
        </StaggerItem>

        {/* Highlighted Currently Building card */}
        <StaggerItem>
          <section aria-label="Currently Building">
            <Card highlighted>
              <SectionHeading
                title="Currently Building"
                as="h3"
                rightSlot={
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent">
                    <span className="relative flex h-2 w-2" aria-hidden="true">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    in progress
                  </span>
                }
              />

              <ul className="flex flex-wrap gap-2">
                {currentlyBuilding.map((item) => (
                  <li key={item}>
                    <Chip variant="accent">{item}</Chip>
                  </li>
                ))}
              </ul>
            </Card>
          </section>
        </StaggerItem>
      </StaggerReveal>
    </div>
  )
}
