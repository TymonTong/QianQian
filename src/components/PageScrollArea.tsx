import type { HTMLAttributes, ReactNode } from "react"
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area"
import { ScrollBar } from "@/components/ui/scroll-area"

export function PageScrollArea({ overlay = false, as: Tag = "div", onMount, children, ...props }: HTMLAttributes<HTMLElement> & {
  overlay?: boolean
  as?: "main" | "div"
  onMount?: (node: HTMLElement | null) => void
  children: ReactNode
}) {
  if (!overlay) return <Tag ref={onMount} {...props}>{children}</Tag>
  return (
    <ScrollAreaPrimitive.Root className="final-scroll-area">
      <ScrollAreaPrimitive.Viewport render={<Tag />} ref={onMount} {...props}>
        {children}
      </ScrollAreaPrimitive.Viewport>
      <ScrollBar style={{ right: 4 }} />
    </ScrollAreaPrimitive.Root>
  )
}
