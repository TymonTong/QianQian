import { useEffect, useRef, useState, type ComponentProps } from "react"
import { loadExpertAnimation } from "@/lib/expert-animation"

type Props = Omit<ComponentProps<"img">, "src" | "onLoad" | "onError"> & {
  src: string
  poster: string
}

// The tiny poster is bundled with the app, so a slow/failed animation download
// never leaves a blank character. Mount a new player only for the selected role.
function WebpAnimation({ src, poster, style, ...props }: Props) {
  const [url, setUrl] = useState<string>()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let disposed = false
    let objectUrl: string | undefined
    void loadExpertAnimation(src)
      .then((blob) => {
        if (disposed) return
        objectUrl = URL.createObjectURL(blob)
        setUrl(objectUrl)
      })
      .catch(() => {
        // Keep the real character visible when the network is unavailable.
      })
    return () => {
      disposed = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [src])

  return (
    <>
      <img
        {...props}
        src={poster}
        style={{ ...style, visibility: ready ? "hidden" : "visible" }}
      />
      {url && (
        <img
          {...props}
          src={url}
          style={{ ...style, opacity: ready ? 1 : 0 }}
          onLoad={() => setReady(true)}
          onError={() => setReady(false)}
          data-expert-animation=""
        />
      )}
    </>
  )
}

type AnimationProps = Props & {
  video: string
  localVideo?: string
  playback: number
}

export function ExpertAnimation({
  video,
  localVideo = video,
  playback,
  src,
  poster,
  ...props
}: AnimationProps) {
  const [fallback, setFallback] = useState(false)
  const [url, setUrl] = useState<string>()
  useEffect(() => {
    let disposed = false
    let objectUrl: string | undefined
    // A regular cached GET avoids slow/non-cacheable media Range requests.
    void loadExpertAnimation(video, localVideo)
      .then((blob) => {
        if (disposed) return
        objectUrl = URL.createObjectURL(blob)
        setUrl(objectUrl)
      })
      .catch(() => {
        if (!disposed) setFallback(true)
      })
    return () => {
      disposed = true
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [video, localVideo])
  return fallback ? (
    <WebpAnimation key={playback} src={src} poster={poster} {...props} />
  ) : url ? (
    <TransparentVideo
      {...props}
      src={src}
      poster={poster}
      key={url}
      video={url}
      playback={playback}
      onUnsupported={() => setFallback(true)}
    />
  ) : (
    <img {...props} src={poster} alt="" />
  )
}

function TransparentVideo({
  video,
  playback,
  poster,
  style,
  className,
  width,
  height,
  onUnsupported,
}: AnimationProps & {
  onUnsupported: () => void
}) {
  const ref = useRef<HTMLVideoElement>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    const player = ref.current
    if (!player) return
    // Replay the buffered media without changing its URL or other players.
    player.currentTime = 0
    void player.play().catch(() => {})
  }, [playback])

  return (
    <>
      <img
        src={poster}
        alt=""
        className={className}
        width={width}
        height={height}
        style={{ ...style, visibility: ready ? "hidden" : "visible" }}
      />
      <video
        ref={ref}
        crossOrigin="anonymous"
        src={video}
        className={className}
        width={width}
        height={height}
        style={{ ...style, opacity: ready ? 1 : 0 }}
        autoPlay
        muted
        playsInline
        preload="auto"
        aria-hidden="true"
        data-expert-animation=""
        onError={onUnsupported}
        onLoadedData={(event) => {
          // Fall back to WebP if a browser decodes WebM without transparency.
          try {
            const canvas = document.createElement("canvas")
            canvas.width = canvas.height = 1
            const context = canvas.getContext("2d")!
            context.drawImage(event.currentTarget, 0, 0, 1, 1, 0, 0, 1, 1)
            if (context.getImageData(0, 0, 1, 1).data[3] !== 0) {
              onUnsupported()
              return
            }
            setReady(true)
          } catch {
            onUnsupported()
          }
        }}
      />
    </>
  )
}
