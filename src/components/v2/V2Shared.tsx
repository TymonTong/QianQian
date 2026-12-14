import type { ComponentProps } from "react"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"

export function Glyph({ src, size = 16 }: { src: string; size?: number }) {
  return (
    <img
      className="v2-glyph"
      src={src}
      width={size}
      height={size}
      alt=""
      aria-hidden="true"
    />
  )
}

export function IconAction({
  label,
  src,
  ...props
}: ComponentProps<typeof Button> & { label: string; src: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={<Button variant="ghost" size="icon" {...props} />}
        aria-label={label}
      >
        <Glyph src={src} />
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}
