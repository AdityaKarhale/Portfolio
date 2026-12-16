/**
 * Validates that a URL is a real http: or https: URL.
 * Any null, empty, or non-http(s) value (e.g. javascript:, relative path) returns null.
 */
export function getValidHttpUrl(url: string | null | undefined): string | null {
  if (!url) return null
  const trimmed = url.trim()
  if (!trimmed) return null

  try {
    const parsed = new URL(trimmed)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.href
    }
    return null
  } catch {
    return null
  }
}
