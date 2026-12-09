import { useEffect, useState, type ComponentProps } from "react"
import { loadExpertAnimation } from "@/lib/expert-animation"

type Props = Omit<ComponentProps<"img">, "src" | "onLoad" | "onError"> & {
  src: string
  poster: string
}

// The tiny poster is bundled with the app, so a slow/failed animation download
// never leaves a blank character. Mount a new player only for the selected role.
export function ExpertAnimation({ src, poster, style, ...props }: Props) {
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
