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
    const mirror = document.createElement("textarea")
    mirror.tabIndex = -1
    mirror.setAttribute("aria-hidden", "true")
    mirror.style.cssText =
      "position:fixed;left:-10000px;top:0;height:0;min-height:0;max-height:none;visibility:hidden;overflow:hidden;pointer-events:none;field-sizing:fixed;"
    document.body.appendChild(mirror)
    function measure() {
      const styles = getComputedStyle(textarea)
      mirror.style.width = styles.width
      mirror.style.boxSizing = styles.boxSizing
      mirror.style.font = styles.font
      mirror.style.letterSpacing = styles.letterSpacing
      mirror.style.padding = styles.padding
      mirror.style.border = styles.border
      mirror.style.whiteSpace = styles.whiteSpace
      mirror.style.overflowWrap = styles.overflowWrap
      mirror.value = draft
      const textHeight = Math.min(
        252 - (hasAttachments ? 72 : 0),
        Math.max(32, mirror.scrollHeight)
      )
      const fieldHeight = 68 + textHeight + (hasAttachments ? 72 : 0)
      root.style.setProperty("--composer-text-height", `${textHeight}px`)
      root.style.setProperty("--composer-expanded-height", `${fieldHeight}px`)
      root.style.setProperty(
        "--composer-attachment-height",
        hasAttachments ? "72px" : "0px"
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
    return () => {
      observer.disconnect()
      mirror.remove()
    }
  }, [rootRef, textareaRef, enabled, draft, hasAttachments])
}
