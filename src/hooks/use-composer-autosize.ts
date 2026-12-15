import { useLayoutEffect, type RefObject } from "react"

export function useComposerAutosize(
  rootRef: RefObject<HTMLDivElement | null>,
  textareaRef: RefObject<HTMLTextAreaElement | null>,
  enabled: boolean,
  draft: string,
  hasAttachments: boolean
) {
  useLayoutEffect(() => {
    if (!enabled) return
    const root = rootRef.current!
    const textarea = textareaRef.current!
    function measure() {
      textarea.style.height = "0px"
      const textHeight = Math.min(
        252 - (hasAttachments ? 72 : 0),
        Math.max(32, textarea.scrollHeight)
      )
      textarea.style.removeProperty("height")
      const fieldHeight = 68 + textHeight + (hasAttachments ? 72 : 0)
      root.style.setProperty("--composer-text-height", `${textHeight}px`)
      root.style.setProperty("--composer-expanded-height", `${fieldHeight}px`)
      root.style.setProperty(
        "--composer-attachment-height",
        hasAttachments ? "72px" : "0px"
      )
      root
        .closest<HTMLElement>(".v2-conversation")
        ?.style.setProperty(
          "--conversation-composer-height",
          `${fieldHeight}px`
        )
    }
    measure()
    let previousWidth = textarea.clientWidth
    const observer = new ResizeObserver(() => {
      if (textarea.clientWidth !== previousWidth) {
        previousWidth = textarea.clientWidth
        measure()
      }
    })
    observer.observe(textarea)
    return () => observer.disconnect()
  }, [rootRef, textareaRef, enabled, draft, hasAttachments])
}
