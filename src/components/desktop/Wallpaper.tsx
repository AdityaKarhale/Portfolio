import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { useEffect } from 'react'
import { useThemeStore } from '../../store/useThemeStore'
import { useWallpaperStore, type WallpaperId } from '../../store/useWallpaperStore'
import { Z_INDEX } from '../../styles/zIndex'

const WALLPAPER_CLASSES: Record<WallpaperId, { light: string; dark: string }> = {
  aurora: {
    light: 'wallpaper-aurora-light',
    dark: 'wallpaper-aurora-dark',
  },
  'midnight-grid': {
    light: 'wallpaper-midnight-grid-light',
    dark: 'wallpaper-midnight-grid-dark',
  },
  'soft-mesh': {
    light: 'wallpaper-soft-mesh-light',
    dark: 'wallpaper-soft-mesh-dark',
  },
}

export function Wallpaper() {
  const wallpaper = useWallpaperStore((state) => state.wallpaper)
  const theme = useThemeStore((state) => state.theme)
  const prefersReducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 90, damping: 24, mass: 0.5 })
  const y = useSpring(rawY, { stiffness: 90, damping: 24, mass: 0.5 })

  useEffect(() => {
    if (prefersReducedMotion) {
      rawX.set(0)
      rawY.set(0)
      return
    }

    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches
    if (isCoarsePointer) return

    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window
      if (!innerWidth || !innerHeight) return
      const nx = event.clientX / innerWidth - 0.5
      const ny = event.clientY / innerHeight - 0.5
      rawX.set(-nx * 14)
      rawY.set(-ny * 10)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [prefersReducedMotion, rawX, rawY])

  const classes = WALLPAPER_CLASSES[wallpaper]
  const activeClass = theme === 'dark' ? classes.dark : classes.light

  return (
    <motion.div
      aria-hidden="true"
      style={prefersReducedMotion ? { zIndex: Z_INDEX.WALLPAPER } : { x, y, zIndex: Z_INDEX.WALLPAPER }}
      className="pointer-events-none fixed -inset-4"
    >
      <AnimatePresence mode="sync" initial={false}>
        <motion.div
          key={`${wallpaper}-${theme}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: 'easeOut' }}
          className={`wallpaper-layer absolute inset-0 ${activeClass}`}
        />
      </AnimatePresence>
    </motion.div>
  )
}
