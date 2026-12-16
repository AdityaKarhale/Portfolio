export const TOP_BAR_HEIGHT = 36
export const DOCK_INSET_BOTTOM = 100
export const MOBILE_DOCK_INSET_BOTTOM = 76
export const WINDOW_TITLE_BAR_HEIGHT = 40

export const MIN_WINDOW_WIDTH = 420
export const MIN_WINDOW_HEIGHT = 320
export const MAX_WINDOW_WIDTH = 1100
export const MAX_WINDOW_HEIGHT = 720

export const DESKTOP_WIDTH_RATIO = 0.7
export const DESKTOP_HEIGHT_RATIO = 0.72
export const TABLET_SIZE_RATIO = 0.88

export const CASCADE_OFFSET = 28
export const MIN_TITLE_BAR_VISIBLE_X = 80

export const MOBILE_BREAKPOINT = 768
export const DESKTOP_BREAKPOINT = 1024

export interface WindowBounds {
  x: number
  y: number
  width: number
  height: number
}

export interface WorkArea {
  left: number
  top: number
  width: number
  height: number
  right: number
  bottom: number
}

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max)
}

export function getWorkArea(viewportWidth: number, viewportHeight: number): WorkArea {
  const top = TOP_BAR_HEIGHT
  const width = Math.max(viewportWidth, 320)
  const height = Math.max(
    Math.min(MIN_WINDOW_HEIGHT, Math.max(0, viewportHeight - top)),
    viewportHeight - top - DOCK_INSET_BOTTOM,
  )
  return {
    left: 0,
    top,
    width,
    height,
    right: width,
    bottom: top + height,
  }
}

export function clampWindowBoundsToWorkArea(
  bounds: WindowBounds,
  viewportWidth: number,
  viewportHeight: number,
): WindowBounds {
  const workArea = getWorkArea(viewportWidth, viewportHeight)
  const effectiveMinW = Math.min(MIN_WINDOW_WIDTH, workArea.width)
  const effectiveMinH = Math.min(MIN_WINDOW_HEIGHT, workArea.height)

  const width = clamp(Math.round(bounds.width), effectiveMinW, workArea.width)
  const height = clamp(Math.round(bounds.height), effectiveMinH, workArea.height)
  const x = clamp(Math.round(bounds.x), workArea.left, Math.max(workArea.left, workArea.right - width))
  const y = clamp(Math.round(bounds.y), workArea.top, Math.max(workArea.top, workArea.bottom - height))

  return { x, y, width, height }
}

export function computeInitialWindowBounds(
  existingOpenCount: number,
  viewportWidth: number,
  viewportHeight: number,
): WindowBounds {
  const workArea = getWorkArea(viewportWidth, viewportHeight)
  const isTablet = viewportWidth >= MOBILE_BREAKPOINT && viewportWidth < DESKTOP_BREAKPOINT

  const widthRatio = isTablet ? TABLET_SIZE_RATIO : DESKTOP_WIDTH_RATIO
  const heightRatio = isTablet ? TABLET_SIZE_RATIO : DESKTOP_HEIGHT_RATIO

  const effectiveMinW = Math.min(MIN_WINDOW_WIDTH, workArea.width)
  const effectiveMinH = Math.min(MIN_WINDOW_HEIGHT, workArea.height)

  const width = clamp(
    Math.round(workArea.width * widthRatio),
    effectiveMinW,
    Math.min(MAX_WINDOW_WIDTH, workArea.width),
  )
  const height = clamp(
    Math.round(workArea.height * heightRatio),
    effectiveMinH,
    Math.min(MAX_WINDOW_HEIGHT, workArea.height),
  )

  const centeredX = workArea.left + Math.round((workArea.width - width) / 2)
  const centeredY = workArea.top + Math.round((workArea.height - height) / 2)

  // Wrap cascade if many windows open so offset remains readable
  const step = existingOpenCount % 6
  const cascadedX = centeredX + step * CASCADE_OFFSET
  const cascadedY = centeredY + step * CASCADE_OFFSET

  return clampWindowBoundsToWorkArea(
    { x: cascadedX, y: cascadedY, width, height },
    viewportWidth,
    viewportHeight,
  )
}
