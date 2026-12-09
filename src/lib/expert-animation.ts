// Keep the downloaded bytes shared; each player gets its own playback URL.
// Replaying one card must neither refetch the file nor restart another card.
const animations = new Map<string, Promise<Blob>>()

export function loadExpertAnimation(src: string): Promise<Blob> {
  const cached = animations.get(src)
  if (cached) return cached

  const pending = fetch(src)
    .then((response) => {
      if (!response.ok)
        throw new Error(`Animation request failed: ${response.status}`)
      return response.blob()
    })
    .catch((error: unknown) => {
      animations.delete(src)
      throw error
    })
  animations.set(src, pending)
  return pending
}

export function warmExpertAnimations(sources: string[]) {
  for (const src of sources) void loadExpertAnimation(src).catch(() => {})
}
