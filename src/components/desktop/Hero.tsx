import { motion, useReducedMotion } from 'framer-motion'
import { Download, FolderGit2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { portfolio } from '../../data/portfolio'

const { profile } = portfolio
import { useAppsStore } from '../../store/useAppsStore'

function useTypewriter(words: string[], disabled: boolean) {
  const [wordIndex, setWordIndex] = useState(0)
  const [charCount, setCharCount] = useState(() => (disabled ? words[0]?.length ?? 0 : 0))
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (disabled || words.length === 0) return

    const currentWord = words[wordIndex] ?? ''
    let delay = isDeleting ? 34 : 62

    if (!isDeleting && charCount === currentWord.length) {
      delay = 1800
    } else if (isDeleting && charCount === 0) {
      delay = 280
    }

    const timer = window.setTimeout(() => {
      if (!isDeleting) {
        if (charCount < currentWord.length) {
          setCharCount((c) => c + 1)
        } else {
          setIsDeleting(true)
        }
      } else {
        if (charCount > 0) {
          setCharCount((c) => c - 1)
        } else {
          setIsDeleting(false)
          setWordIndex((idx) => (idx + 1) % words.length)
        }
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [charCount, disabled, isDeleting, wordIndex, words])

  if (disabled) return words[0] ?? ''
  return (words[wordIndex] ?? '').slice(0, charCount)
}

export function Hero() {
  const openApp = useAppsStore((state) => state.openApp)
  const prefersReducedMotion = Boolean(useReducedMotion())
  const typedRole = useTypewriter(profile.hero.roles, prefersReducedMotion)

  return (
    <motion.section
      aria-label="Introduction"
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.24, delay: 0.14, ease: 'easeOut' }}
      onClick={(event) => event.stopPropagation()}
      className="mx-auto flex max-w-xl flex-col items-center text-center lg:px-4"
    >
      <p className="font-mono text-xs sm:text-sm tracking-wide text-accent">
        {profile.hero.greeting}
      </p>

      <h1 className="mt-2 text-4xl sm:text-5xl xl:text-6xl font-light tracking-tight text-text">
        {profile.name}
      </h1>

      <div
        aria-live="polite"
        className="mt-3 flex h-7 items-center justify-center font-mono text-sm sm:text-base text-text/90"
      >
        <span>{typedRole}</span>
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="ml-1 inline-block h-4 w-[2px] animate-pulse bg-accent"
          />
        )}
      </div>

      <p className="mt-3 max-w-md text-sm leading-relaxed text-text-muted">
        {profile.hero.bio}
      </p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => openApp('projects')}
          aria-label="View Projects"
          className={[
            'inline-flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-xs sm:text-sm font-medium',
            'text-white dark:text-slate-950 shadow-sm transition-all duration-150',
            'hover:brightness-110 active:scale-[0.99]',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          ].join(' ')}
        >
          <FolderGit2 className="h-4 w-4" aria-hidden="true" />
          <span>View Projects</span>
        </button>

        <a
          href={profile.resumeUrl}
          download={profile.resumeFilename}
          aria-label="Download Resume PDF"
          className={[
            'inline-flex items-center gap-2 rounded-xl border border-[var(--glass-border)]',
            'bg-[var(--glass-surface)] px-4 py-2.5 text-xs sm:text-sm font-medium text-text',
            'backdrop-blur-md transition-colors duration-150 hover:border-accent/40 hover:text-accent',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg',
          ].join(' ')}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download Resume</span>
        </a>
      </div>
    </motion.section>
  )
}
