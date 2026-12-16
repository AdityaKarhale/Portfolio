import { create } from 'zustand'

export type WallpaperId = 'aurora' | 'midnight-grid' | 'soft-mesh'

export interface WallpaperOption {
  id: WallpaperId
  label: string
}

export const WALLPAPERS: WallpaperOption[] = [
  { id: 'aurora', label: 'Aurora' },
  { id: 'midnight-grid', label: 'Midnight Grid' },
  { id: 'soft-mesh', label: 'Soft Mesh' },
]

const WALLPAPER_STORAGE_KEY = 'portfolio-wallpaper'

function isWallpaperId(value: string | null): value is WallpaperId {
  return value === 'aurora' || value === 'midnight-grid' || value === 'soft-mesh'
}

function getInitialWallpaper(): WallpaperId {
  if (typeof window === 'undefined') return 'aurora'
  try {
    const stored = window.localStorage.getItem(WALLPAPER_STORAGE_KEY)
    if (isWallpaperId(stored)) return stored
  } catch {
    // Ignore storage access errors
  }
  return 'aurora'
}

function persistWallpaper(wallpaper: WallpaperId) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(WALLPAPER_STORAGE_KEY, wallpaper)
  } catch {
    // Ignore storage access errors
  }
}

interface WallpaperState {
  wallpaper: WallpaperId
  setWallpaper: (wallpaper: WallpaperId) => void
  cycleWallpaper: () => WallpaperId
}

export const useWallpaperStore = create<WallpaperState>((set, get) => ({
  wallpaper: getInitialWallpaper(),
  setWallpaper: (wallpaper) => {
    persistWallpaper(wallpaper)
    set({ wallpaper })
  },
  cycleWallpaper: () => {
    const current = get().wallpaper
    const idx = WALLPAPERS.findIndex((item) => item.id === current)
    const next = WALLPAPERS[(idx + 1) % WALLPAPERS.length].id
    persistWallpaper(next)
    set({ wallpaper: next })
    return next
  },
}))
