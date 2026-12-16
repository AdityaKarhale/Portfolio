import { useEffect } from 'react'
import { useThemeStore } from '../store/useThemeStore'

/** Keeps the root <html> element's "dark" class synchronized with theme state. */
export function useThemeEffect() {
  const theme = useThemeStore((state) => state.theme)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])
}
