import { useId, type CSSProperties, type Ref } from "react"
import { expertAnimations, type Expert } from "@/data/experts"
import { Button } from "@/components/ui/button"
import { DialogTrigger } from "@/components/ui/dialog"
import { Icon } from "@/components/shared"

export function PortraitExpertWelcome({
  expert,
  playback,
  backdropActive,
  triggerRef,
}: {
  expert: Expert
  playback: number
  backdropActive: boolean
  triggerRef: Ref<HTMLButtonElement>
}) {
  const playbackId = useId()
  const isSocial = expert.id === "social"
  const animation = expertAnimations[expert.id] ?? `${import.meta.env.BASE_URL}assets/director-once.webp`

  return (
    <>
      <div
        className="portrait-backdrop"
        data-active={backdropActive}
        style={
          {
            "--portrait-tint": backdropActive
              ? isSocial
                ? "#ffe1dc"
                : "#daffe8"
              : "#ffffff",
          } as CSSProperties
        }
      >
        <img
          key={playback}
          src={`${animation}?play=${encodeURIComponent(playbackId)}-${playback}`}
          width={160}
          height={120}
          alt=""
          fetchPriority="high"
          className="portrait-character"
        />
      </div>
      <div className="portrait-greeting">
        <DialogTrigger
          render={
            <Button
              ref={triggerRef}
              variant="secondary"
              className="h-9 w-fit gap-1 rounded-full"
            />
          }
          aria-label={`当前专家：${expert.role}，点击切换`}
        >
          {expert.role}
          <Icon name="imgHugeiconsStrokeRoundedArrowsArrowRight2" />
        </DialogTrigger>
        <h1>{isSocial ? "有什么需要我做的？" : "今天要完成什么工作？"}</h1>
      </div>
    </>
  )
}
