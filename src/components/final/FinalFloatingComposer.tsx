import { useCallback, useLayoutEffect, useRef, useState, type ComponentProps } from "react"
import { createPortal } from "react-dom"
import { V2Composer } from "@/components/v2/V2Composer"

// Keep one composer mounted while its position and size follow the scroll area.
export function FinalFloatingComposer(props: ComponentProps<typeof V2Composer>) {
  const placeholder = useRef<HTMLDivElement>(null)
  const floating = useRef<HTMLDivElement>(null)
  const [host, setHost] = useState<HTMLElement | null>(null)
  const mount = useCallback((node: HTMLDivElement | null) => {
    placeholder.current = node
    setHost(node?.closest<HTMLElement>(".v2-main") ?? null)
  }, [])

  useLayoutEffect(() => {
    if (!host || !floating.current || !placeholder.current) return
    const scroller = placeholder.current.closest<HTMLElement>(".v2-page-content")!
    let frame = 0
    const update = () => {
      frame = 0
      const slot = placeholder.current!
      const element = floating.current!
      const bounds = slot.getBoundingClientRect()
      const parent = host.getBoundingClientRect()
      const dockTop = parent.width < 900 ? 64 : 12
      const top = Math.max(dockTop, bounds.top - parent.top)
      const progress = Math.min(1, Math.max(0, (dockTop + 68 - top) / 68))
      const center = bounds.left - parent.left + bounds.width / 2
      const dockWidth = Math.min(640, parent.width < 900 ? parent.width - 48 : parent.width - 500)
      element.style.setProperty("--composer-wide-width", `${bounds.width}px`)
      element.style.setProperty("--composer-dock-width", `${dockWidth}px`)
      element.style.top = `${top}px`
      element.style.left = `${center + (parent.width / 2 - center) * progress}px`
      element.style.setProperty("--dock-progress", String(progress))
      element.dataset.docked = String(progress === 1)
      host.style.setProperty("--final-header-opacity", String(Math.min(1, scroller.scrollTop / 48)))
      const composer = element.querySelector<HTMLElement>(".v2-composer")!
      const expandedHeight = parseFloat(getComputedStyle(composer).getPropertyValue("--composer-expanded-height")) || 100
      const fieldHeight = progress === 0 ? element.querySelector(".v2-composer-field")!.getBoundingClientRect().height : expandedHeight
      const reservedHeight = fieldHeight + (element.querySelector(".v2-data-connections") ? 40 : 0)
      slot.style.height = `${reservedHeight}px`
      slot.closest<HTMLElement>(".v2-dashboard-hero")?.style.setProperty("--composer-reserved-height", `${reservedHeight}px`)
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(host)
    observer.observe(placeholder.current)
    observer.observe(floating.current)
    scroller.addEventListener("scroll", schedule, { passive: true })
    update()
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      scroller.removeEventListener("scroll", schedule)
      host.style.removeProperty("--final-header-opacity")
    }
  }, [host])

  return <>
    <div ref={mount} className="final-composer-placeholder" />
    {host && createPortal(
      <div ref={floating} className="final-floating-composer">
        <V2Composer {...props} enableUploads />
      </div>, host,
    )}
  </>
}
