import { create } from 'zustand'
import {
  clampWindowBoundsToWorkArea,
  computeInitialWindowBounds,
  getWorkArea,
  type WindowBounds,
} from '../constants/windowDefaults'
import type { AppId } from '../data/portfolio'
import { getAppDefinition, type OpenAppPayload } from './useAppsStore'

export interface MinimizeOffset {
  dx: number
  dy: number
}

export interface WindowState {
  id: AppId
  appId: AppId
  title: string
  payload?: OpenAppPayload
  x: number
  y: number
  width: number
  height: number
  zIndex: number
  minimized: boolean
  maximized: boolean
  previousBounds?: WindowBounds
  animateBounds?: boolean
  minimizeOffset?: MinimizeOffset
}

interface WindowsStoreState {
  windows: WindowState[]
  nextZIndex: number
  focusedWindowId: AppId | null
  openApp: (appId: AppId, payload?: OpenAppPayload) => void
  closeWindow: (id: AppId) => void
  minimizeWindow: (id: AppId) => void
  restoreWindow: (id: AppId) => void
  toggleMaximize: (id: AppId) => void
  focusWindow: (id: AppId) => void
  moveWindow: (id: AppId, x: number, y: number) => void
  resizeWindow: (id: AppId, bounds: WindowBounds) => void
  minimizeAll: () => void
  closeAll: () => void
  clampWindowsToViewport: (viewportWidth: number, viewportHeight: number) => void
}

function getViewportSize() {
  if (typeof window === 'undefined') {
    return { width: 1280, height: 800 }
  }
  return { width: window.innerWidth, height: window.innerHeight }
}

function computeMinimizeOffset(win: WindowState): MinimizeOffset {
  if (typeof document === 'undefined') return { dx: 0, dy: 240 }
  const elements = document.querySelectorAll(`[data-app-id="${win.appId}"]`)
  let targetRect: DOMRect | null = null

  for (const el of elements) {
    const rect = el.getBoundingClientRect()
    if (rect.width > 0 && rect.height > 0) {
      targetRect = rect
      break
    }
  }

  if (!targetRect) {
    return { dx: 0, dy: 240 }
  }

  const dockCenterX = targetRect.left + targetRect.width / 2
  const dockCenterY = targetRect.top + targetRect.height / 2
  const winCenterX = win.x + win.width / 2
  const winCenterY = win.y + win.height / 2

  return {
    dx: Math.round(dockCenterX - winCenterX),
    dy: Math.round(dockCenterY - winCenterY),
  }
}

function findNextFocusedId(windows: WindowState[], excludeId?: AppId): AppId | null {
  let highest: WindowState | null = null
  for (const win of windows) {
    if (win.id === excludeId || win.minimized) continue
    if (!highest || win.zIndex > highest.zIndex) {
      highest = win
    }
  }
  return highest?.id ?? null
}

export const useWindowsStore = create<WindowsStoreState>((set) => ({
  windows: [],
  nextZIndex: 1,
  focusedWindowId: null,

  openApp: (appId, payload) =>
    set((state) => {
      const existing = state.windows.find((w) => w.appId === appId)
      const nextZ = state.nextZIndex

      if (existing) {
        return {
          nextZIndex: nextZ + 1,
          focusedWindowId: existing.id,
          windows: state.windows.map((w) =>
            w.id === existing.id
              ? {
                  ...w,
                  payload,
                  minimized: false,
                  animateBounds: false,
                  zIndex: nextZ,
                }
              : w,
          ),
        }
      }

      const app = getAppDefinition(appId)
      const { width: vw, height: vh } = getViewportSize()
      const bounds = computeInitialWindowBounds(state.windows.length, vw, vh)

      const created: WindowState = {
        id: app.id,
        appId: app.id,
        title: app.title,
        payload,
        ...bounds,
        zIndex: nextZ,
        minimized: false,
        maximized: false,
        animateBounds: false,
      }

      return {
        windows: [...state.windows, created],
        nextZIndex: nextZ + 1,
        focusedWindowId: created.id,
      }
    }),

  closeWindow: (id) =>
    set((state) => {
      const remaining = state.windows.filter((w) => w.id !== id)
      const nextFocused =
        state.focusedWindowId === id ? findNextFocusedId(remaining) : state.focusedWindowId
      return {
        windows: remaining,
        focusedWindowId: nextFocused,
      }
    }),

  minimizeWindow: (id) =>
    set((state) => {
      const updated = state.windows.map((w) =>
        w.id === id
          ? {
              ...w,
              minimized: true,
              animateBounds: false,
              minimizeOffset: computeMinimizeOffset(w),
            }
          : w,
      )
      const nextFocused =
        state.focusedWindowId === id
          ? findNextFocusedId(updated, id)
          : state.focusedWindowId
      return {
        windows: updated,
        focusedWindowId: nextFocused,
      }
    }),

  restoreWindow: (id) =>
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target) return state
      const nextZ = state.nextZIndex
      return {
        nextZIndex: nextZ + 1,
        focusedWindowId: id,
        windows: state.windows.map((w) =>
          w.id === id
            ? { ...w, minimized: false, animateBounds: false, zIndex: nextZ }
            : w,
        ),
      }
    }),

  toggleMaximize: (id) =>
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target) return state

      const { width: vw, height: vh } = getViewportSize()
      const workArea = getWorkArea(vw, vh)
      const nextZ = state.nextZIndex

      return {
        nextZIndex: nextZ + 1,
        focusedWindowId: id,
        windows: state.windows.map((w) => {
          if (w.id !== id) return w

          if (!w.maximized) {
            return {
              ...w,
              maximized: true,
              minimized: false,
              animateBounds: true,
              zIndex: nextZ,
              previousBounds: {
                x: w.x,
                y: w.y,
                width: w.width,
                height: w.height,
              },
              x: workArea.left,
              y: workArea.top,
              width: workArea.width,
              height: workArea.height,
            }
          }

          const restored = clampWindowBoundsToWorkArea(
            w.previousBounds ?? computeInitialWindowBounds(0, vw, vh),
            vw,
            vh,
          )
          return {
            ...w,
            maximized: false,
            minimized: false,
            animateBounds: true,
            zIndex: nextZ,
            previousBounds: undefined,
            ...restored,
          }
        }),
      }
    }),

  focusWindow: (id) =>
    set((state) => {
      const target = state.windows.find((w) => w.id === id)
      if (!target) return state
      if (state.focusedWindowId === id && !target.minimized) return state

      const nextZ = state.nextZIndex
      return {
        nextZIndex: nextZ + 1,
        focusedWindowId: id,
        windows: state.windows.map((w) =>
          w.id === id
            ? { ...w, minimized: false, animateBounds: false, zIndex: nextZ }
            : w,
        ),
      }
    }),

  moveWindow: (id, x, y) =>
    set((state) => ({
      windows: state.windows.map((w) => {
        if (w.id !== id || w.maximized) return w
        return { ...w, x: Math.round(x), y: Math.round(y), animateBounds: false }
      }),
    })),

  resizeWindow: (id, bounds) =>
    set((state) => {
      const { width: vw, height: vh } = getViewportSize()
      const clamped = clampWindowBoundsToWorkArea(bounds, vw, vh)
      return {
        windows: state.windows.map((w) => {
          if (w.id !== id || w.maximized) return w
          return { ...w, ...clamped, animateBounds: false }
        }),
      }
    }),

  minimizeAll: () =>
    set((state) => ({
      focusedWindowId: null,
      windows: state.windows.map((w) => ({
        ...w,
        minimized: true,
        animateBounds: false,
        minimizeOffset: w.minimized ? w.minimizeOffset : computeMinimizeOffset(w),
      })),
    })),

  closeAll: () =>
    set({
      windows: [],
      focusedWindowId: null,
    }),

  clampWindowsToViewport: (viewportWidth, viewportHeight) =>
    set((state) => {
      const workArea = getWorkArea(viewportWidth, viewportHeight)
      return {
        windows: state.windows.map((w) => {
          if (w.maximized) {
            return {
              ...w,
              x: workArea.left,
              y: workArea.top,
              width: workArea.width,
              height: workArea.height,
              animateBounds: false,
              previousBounds: w.previousBounds
                ? clampWindowBoundsToWorkArea(w.previousBounds, viewportWidth, viewportHeight)
                : undefined,
            }
          }

          const clamped = clampWindowBoundsToWorkArea(
            { x: w.x, y: w.y, width: w.width, height: w.height },
            viewportWidth,
            viewportHeight,
          )
          return { ...w, ...clamped, animateBounds: false }
        }),
      }
    }),
}))
