// Keep the downloaded bytes shared; each player gets its own playback URL.
// Replaying one card must neither refetch the file nor restart another card.
const animations = new Map<string, Promise<Blob>>()

export function loadExpertAnimation(
  src: string,
  origin?: string
): Promise<Blob> {
  const cached = animations.get(src)
  if (cached) return cached

  async function download(url: string, timeout?: number) {
    const response = await fetch(
      url,
      timeout ? { signal: AbortSignal.timeout(timeout) } : undefined
    )
    if (!response.ok)
      throw new Error(`Animation request failed: ${response.status}`)
    return response.blob()
  }
  const pending = download(src, origin && origin !== src ? 10000 : undefined)
    .catch((error: unknown) => {
      if (origin && origin !== src) return download(origin)
      throw error
    })
    .catch((error: unknown) => {
      animations.delete(src)
      throw error
    })
  animations.set(src, pending)
  return pending
}
