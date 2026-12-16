import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Check, ExternalLink, Mail, MapPin, Phone } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { portfolio } from '../../../data/portfolio'
import { SocialIcon } from '../../ui/SocialIcon'
import { StaggerItem, StaggerReveal } from '../../ui/StaggerReveal'
import { ContactCard } from './ContactCard'
import { copyToClipboard } from './copyToClipboard'

type CopyTarget = 'email' | 'phone'

export function ContactWindow() {
  const { profile } = portfolio
  const prefersReducedMotion = Boolean(useReducedMotion())

  const [copiedId, setCopiedId] = useState<CopyTarget | null>(null)
  const [announcement, setAnnouncement] = useState('')
  const timerRef = useRef<number | null>(null)

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current)
      }
    }
  }, [])

  const handleCopy = async (id: CopyTarget, value: string, label: string) => {
    const ok = await copyToClipboard(value)
    if (!ok) return

    setCopiedId(id)
    setAnnouncement(`Copied ${label}`)

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current)
    }

    timerRef.current = window.setTimeout(() => {
      setCopiedId(null)
    }, 1500)
  }

  const githubDisplay = profile.github.replace(/^https?:\/\//, '')
  const linkedinDisplay = profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')
  const telHref = `tel:${profile.phone.replace(/\s+/g, '')}`

  return (
    <div className="relative mx-auto w-full max-w-3xl pb-4">
      <StaggerReveal className="space-y-5">
        <StaggerItem>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold tracking-tight text-text sm:text-xl">
              Get in touch
            </h2>
            <p className="text-xs sm:text-sm text-text-muted">
              {profile.contactSubtitle}
            </p>
          </div>
        </StaggerItem>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <StaggerItem>
            <ContactCard
              icon={<Mail className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />}
              label="Email"
              value={profile.email}
              action={{
                label: 'Send email',
                href: `mailto:${profile.email}`,
                icon: <Mail className="h-3.5 w-3.5" aria-hidden="true" />,
                ariaLabel: `Send email to ${profile.email}`,
              }}
              onCopy={() => void handleCopy('email', profile.email, 'email')}
              isCopied={copiedId === 'email'}
            />
          </StaggerItem>

          <StaggerItem>
            <ContactCard
              icon={<Phone className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />}
              label="Phone"
              value={profile.phone}
              action={{
                label: 'Call',
                href: telHref,
                icon: <Phone className="h-3.5 w-3.5" aria-hidden="true" />,
                ariaLabel: `Call ${profile.phone}`,
              }}
              onCopy={() => void handleCopy('phone', profile.phone, 'phone number')}
              isCopied={copiedId === 'phone'}
            />
          </StaggerItem>

          <StaggerItem>
            <ContactCard
              icon={<SocialIcon id="github" className="h-4 w-4" />}
              label="GitHub"
              value={githubDisplay}
              action={{
                label: 'Open',
                href: profile.github,
                external: true,
                icon: <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />,
                ariaLabel: 'Open GitHub profile (opens in new tab)',
              }}
            />
          </StaggerItem>

          <StaggerItem>
            <ContactCard
              icon={<SocialIcon id="linkedin" className="h-4 w-4" />}
              label="LinkedIn"
              value={linkedinDisplay}
              action={{
                label: 'Open',
                href: profile.linkedin,
                external: true,
                icon: <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />,
                ariaLabel: 'Open LinkedIn profile (opens in new tab)',
              }}
            />
          </StaggerItem>

          <StaggerItem className="sm:col-span-2">
            <ContactCard
              icon={<MapPin className="h-4 w-4 stroke-[1.75]" aria-hidden="true" />}
              label="Location"
              value={profile.location}
            />
          </StaggerItem>
        </div>
      </StaggerReveal>

      {/* Screen-reader live announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>

      {/* Inside-window copy toast */}
      <AnimatePresence>
        {copiedId && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: prefersReducedMotion ? 0.1 : 0.16 }}
            aria-hidden="true"
            className="pointer-events-none sticky bottom-2 mx-auto mt-4 flex w-fit items-center gap-1.5 rounded-full border border-accent/35 bg-[var(--glass-surface)] px-3.5 py-1.5 font-mono text-xs text-accent shadow-md backdrop-blur-xl"
          >
            <Check className="h-3.5 w-3.5" />
            <span>Copied to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
