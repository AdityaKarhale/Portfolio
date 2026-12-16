import { create } from 'zustand'
import type { AppId } from '../data/portfolio'

export interface WindowItem {
  id: AppId
  title: string
  isOpen: boolean
  isMinimized: boolean
  isMaximized: boolean
  zIndex: number
}

interface WindowStoreState {
  windows: Record<AppId, WindowItem>
  activeWindowId: AppId | null
  topZIndex: number
  openWindow: (id: AppId) => void
  closeWindow: (id: AppId) => void
  focusWindow: (id: AppId) => void
  toggleMinimize: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
}

const initialWindows: Record<AppId, WindowItem> = {
  about: { id: 'about', title: 'About', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
  skills: { id: 'skills', title: 'Skills', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
  projects: { id: 'projects', title: 'Projects', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
  education: { id: 'education', title: 'Education', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
  contact: { id: 'contact', title: 'Contact', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
  resume: { id: 'resume', title: 'Resume', isOpen: false, isMinimized: false, isMaximized: false, zIndex: 1 },
}

export const useWindowStore = create<WindowStoreState>((set) => ({
  windows: initialWindows,
  activeWindowId: null,
  topZIndex: 10,
  openWindow: (id) =>
    set((state) => {
      const nextZ = state.topZIndex + 1
      return {
        topZIndex: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], isOpen: true, isMinimized: false, zIndex: nextZ },
        },
      }
    }),
  closeWindow: (id) =>
    set((state) => ({
      activeWindowId: state.activeWindowId === id ? null : state.activeWindowId,
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isOpen: false, isMinimized: false, isMaximized: false },
      },
    })),
  focusWindow: (id) =>
    set((state) => {
      const nextZ = state.topZIndex + 1
      return {
        topZIndex: nextZ,
        activeWindowId: id,
        windows: {
          ...state.windows,
          [id]: { ...state.windows[id], isMinimized: false, zIndex: nextZ },
        },
      }
    }),
  toggleMinimize: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMinimized: !state.windows[id].isMinimized },
      },
    })),
  toggleMaximize: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: { ...state.windows[id], isMaximized: !state.windows[id].isMaximized },
      },
    })),
}))
