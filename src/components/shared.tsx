import type { ComponentProps } from "react"
import { assets } from "@/data/assets"
import { cn } from "@/lib/utils"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { Card } from "@/components/ui/card"

type IconName = keyof typeof assets.dashboard | keyof typeof assets.chat
export function Icon({
  name,
  size = 16,
  className = "",
}: {
  name: IconName
  size?: number
  className?: string
}) {
  const src =
    (assets.dashboard as Record<string, string>)[name] ??
    (assets.chat as Record<string, string>)[name]
  return (
    <span
      className={cn("asset-icon", className)}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <img src={src} alt="" />
    </span>
  )
}
export function UserAvatar({ large = false }: { large?: boolean }) {
  return (
    <Avatar
      size={large ? "lg" : "default"}
      className={cn("user-avatar", large && "user-avatar-large")}
    >
      <AvatarImage src={assets.dashboard.imgImage13513422} alt="" />
    </Avatar>
  )
}
export function Surface({ className, ...props }: ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn("surface gap-0 rounded-2xl py-0", className)}
      {...props}
    />
  )
}
