import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useCallback, useEffect, useState } from 'react'
import { portfolio } from '../../data/portfolio'
import { Z_INDEX } from '../../styles/zIndex'

const BOOT_SEEN_KEY = 'portfolio-boot-seen'
const STATUS_MESSAGES = ['Loading desktop...', 'Starting windows...', 'Ready'] as const

function shouldShowBootScreen(): boolean {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false
  }
  try {
    return window.sessionStorage.getItem(BOOT_SEEN_KEY) !== '1'
  } catch {
    return false
  }
}

function markBootSeen() {
  try {
    window.sessionStorage.setItem(BOOT_SEEN_KEY, '1')
  } catch {
    // Ignore storage errors
  }
}

export function BootScreen() {
  const { profile } = portfolio
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [visible, setVisible] = useState<boolean>(shouldShowBootScreen)
  const [statusIndex, setStatusIndex] = useState(0)

  const dismiss = useCallback(() => {
    markBootSeen()
    setVisible(false)
  }, [])

  useEffect(() => {
    if (!visible || prefersReducedMotion) return

    const step1 = window.setTimeout(() => setStatusIndex(1), 580)
    const step2 = window.setTimeout(() => setStatusIndex(2), 1180)
    const finish = window.setTimeout(() => dismiss(), 1750)

    const handleKeyDown = () => {
      dismiss()
    }

    window.addEventListener('keydown', handleKeyDown, { once: true })

    return () => {
      window.clearTimeout(step1)
      window.clearTimeout(step2)
      window.clearTimeout(finish)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [dismiss, prefersReducedMotion, visible])

  return (
    <AnimatePresence>
      {visible && !prefersReducedMotion && (
        <motion.div
          role="status"
          aria-label="Loading portfolio desktop"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={dismiss}
          style={{ zIndex: Z_INDEX.BOOT_SCREEN }}
          className="fixed inset-0 flex cursor-pointer flex-col items-center justify-center bg-bg px-6 text-text select-none"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="flex w-full max-w-xs flex-col items-center text-center"
          >
            {/* Monogram with soft accent glow */}
            <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-accent/40 bg-accent/14 font-mono text-2xl font-semibold text-accent shadow-[0_0_40px_-6px_var(--accent)]">
              {profile.initials}
            </div>

            <p className="mt-4 text-base font-medium tracking-tight text-text">
              {profile.name}
            </p>

            {/* Thin animated progress line */}
            <div
              aria-hidden="true"
              className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-border"
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className="h-full w-full bg-accent"
              />
            </div>

            {/* Cycling mono status text */}
            <p className="mt-3 h-4 font-mono text-[11px] text-text-muted">
              {STATUS_MESSAGES[statusIndex]}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
