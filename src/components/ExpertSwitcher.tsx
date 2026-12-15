import { useEffect, useRef, useState, type CSSProperties } from "react"
import {
  experts,
  expertAnimations,
  expertPosters,
  expertVideos,
  expertVideoOrigins,
  type Expert,
  type ExpertId,
} from "@/data/experts"
import { assets } from "@/data/assets"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Field, FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { Icon } from "@/components/shared"
import { ExpertSkeleton } from "@/components/ChatSkeleton"
import { ExpertDirectory } from "@/components/ExpertDirectory"
import { PortraitExpertWelcome } from "@/components/PortraitExpertWelcome"
import { ExpertAnimation } from "@/components/ExpertAnimation"

function ExpertCardContent({
  expert,
  playback,
}: {
  expert: Expert
  playback: number
}) {
  const animation = expertAnimations[expert.id]
  const width = animation ? 120 : expert.imageWidth
  const height = animation ? 90 : expert.imageHeight
  return (
    <>
      <span
        className="expert-portrait"
        style={{ backgroundImage: `linear-gradient(white, ${expert.tint})` }}
      >
        {animation ? (
          <ExpertAnimation
            key={expert.id}
            playback={playback}
            video={expertVideos[expert.id]!}
            localVideo={expertVideoOrigins[expert.id]}
            src={animation}
            poster={expertPosters[expert.id]!}
            alt=""
            width={width}
            height={height}
            draggable={false}
            style={{
              left: `calc(50% + ${animation ? 0 : expert.imageOffset}px)`,
              top: animation ? 0 : undefined,
              width,
              height,
            }}
          />
        ) : (
          <img
            src={expert.image}
            alt=""
            width={width}
            height={height}
            draggable={false}
            style={{
              left: `calc(50% + ${expert.imageOffset}px)`,
              width,
              height,
            }}
          />
        )}
      </span>
      <span className="expert-card-caption">
        <span className="font-medium">{expert.name}</span>
        <span className="text-xs leading-4 text-muted-foreground">
          {expert.role}
        </span>
      </span>
    </>
  )
}

const cardClassName =
  "expert-card h-[150px] w-32 shrink-0 items-center justify-start rounded-xl border-0 bg-background px-1 pt-1 pb-3 text-sm leading-5 has-data-checked:bg-background has-[>[data-slot=field]]:w-32 has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:border-0 has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-sidebar [&>[data-slot=field]]:p-0"

function ExpertChoice({
  expert,
  optionRef,
  onActivate,
  playback,
}: {
  expert: Expert
  optionRef?: (element: HTMLSpanElement | null) => void
  onActivate: () => void
  playback: number
}) {
  return (
    <FieldLabel
      className={cardClassName}
      // Let the native radio process the label/Space activation before closing.
      // Arrow-key selection does not activate this label, so the group stays open.
      onClick={() => requestAnimationFrame(onActivate)}
    >
      <Field className="items-center gap-2">
        <span className="sr-only">
          <RadioGroupItem
            ref={optionRef}
            value={expert.id}
            aria-label={`选择${expert.role}`}
          />
        </span>
        <ExpertCardContent expert={expert} playback={playback} />
      </Field>
    </FieldLabel>
  )
}

export function ExpertSwitcher({
  selectedId,
  onSelect,
  loading = false,
  variant = "cards",
}: {
  selectedId: ExpertId
  onSelect: (id: ExpertId) => void
  loading?: boolean
  variant?: "cards" | "portrait"
}) {
  const [expanded, setExpanded] = useState(false)
  const [directoryOpen, setDirectoryOpen] = useState(false)
  const [directoryDraft, setDirectoryDraft] = useState(selectedId)
  const [directorySearch, setDirectorySearch] = useState("")
  const [portraitPlayback, setPortraitPlayback] = useState(0)
  const [cardPlaybacks, setCardPlaybacks] = useState<
    Partial<Record<ExpertId, number>>
  >({})
  const containerRef = useRef<HTMLDivElement>(null)
  const hoveringRef = useRef(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const optionRefs = useRef<Map<ExpertId, HTMLElement>>(new Map())
  const selected =
    experts.find((expert) => expert.id === selectedId) ?? experts[0]
  const stackedExperts = [
    selected,
    ...experts.filter((expert) => expert !== selected).slice(0, 4),
  ]

  useEffect(() => {
    if (!expanded || directoryOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault()
        setExpanded(false)
        triggerRef.current?.focus({ preventScroll: true })
      }
    }
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [expanded, directoryOpen, selectedId])

  function closeAfterActivation() {
    setDirectoryOpen(false)
    setExpanded(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  function replayCard(id: ExpertId) {
    if (expertAnimations[id]) {
      setCardPlaybacks((values) => ({ ...values, [id]: (values[id] ?? 0) + 1 }))
    }
  }

  function closeDirectory(id = selectedId) {
    if (variant === "portrait") setPortraitPlayback((value) => value + 1)
    else replayCard(id)
    closeAfterActivation()
  }

  function openFromButton(event: React.MouseEvent<HTMLElement>) {
    setExpanded(true)
    if (event.detail === 0) {
      requestAnimationFrame(() => {
        optionRefs.current.get(selectedId)?.focus({ preventScroll: true })
      })
    }
  }

  return (
    <Dialog
      open={directoryOpen}
      onOpenChange={(open) => {
        if (!open && variant === "portrait") {
          closeDirectory()
          return
        }
        if (open) {
          setDirectoryDraft(selectedId)
          setDirectorySearch("")
          setExpanded(false)
          hoveringRef.current = false
        }
        setDirectoryOpen(open)
      }}
    >
      <div
        ref={containerRef}
        className={`expert-switcher ${variant === "portrait" ? "expert-switcher--portrait" : ""}`}
        data-expanded={expanded}
        onBlurCapture={(event) => {
          if (
            !hoveringRef.current &&
            !event.currentTarget.contains(event.relatedTarget)
          ) {
            setExpanded(false)
          }
        }}
      >
        {variant === "portrait" ? (
          <PortraitExpertWelcome
            expert={selected}
            playback={portraitPlayback}
            backdropActive={!directoryOpen}
            triggerRef={triggerRef}
          />
        ) : (
          <>
            <ExpertSkeleton />
            <div
              className="chat-loading-content expert-loaded-cards"
              aria-hidden={loading}
              inert={loading}
            >
              <div
                className="expert-hover-region"
                onPointerEnter={(event) => {
                  if (event.pointerType === "touch") return
                  hoveringRef.current = true
                  setExpanded(true)
                }}
                onPointerLeave={() => {
                  hoveringRef.current = false
                  setExpanded(false)
                }}
              >
                <div
                  id="expert-options"
                  className="expert-options"
                  role="group"
                  aria-label="选择对话专家"
                  aria-hidden={!expanded}
                  inert={!expanded}
                >
                  <RadioGroup
                    name="conversation-expert"
                    value={selectedId}
                    onValueChange={(id) => {
                      onSelect(id)
                      replayCard(id)
                    }}
                    aria-label="选择对话专家"
                    className="absolute inset-0 block"
                  >
                    {experts
                      .filter((expert) => stackedExperts.includes(expert))
                      .map((expert) => {
                        const rank = stackedExperts.indexOf(expert)
                        return (
                          <div
                            key={expert.id}
                            className="expert-card-position"
                            data-rank={rank}
                            style={
                              {
                                "--expert-rank": rank,
                              } as CSSProperties
                            }
                          >
                            <ExpertChoice
                              expert={expert}
                              playback={cardPlaybacks[expert.id] ?? 0}
                              optionRef={(element) => {
                                if (element)
                                  optionRefs.current.set(expert.id, element)
                                else optionRefs.current.delete(expert.id)
                              }}
                              onActivate={closeAfterActivation}
                            />
                          </div>
                        )
                      })}
                  </RadioGroup>
                  <DialogTrigger
                    render={<Button variant="ghost" className="expert-more" />}
                  >
                    更多角色
                  </DialogTrigger>
                </div>
                <img
                  className="expert-stack-glow"
                  src={assets.chat.imgUnion}
                  alt=""
                  width={192}
                  height={68}
                />
                <Button
                  ref={triggerRef}
                  className="switch-expert"
                  size="icon"
                  variant="outline"
                  aria-label="切换专家"
                  aria-expanded={expanded}
                  aria-controls="expert-options"
                  tabIndex={expanded ? -1 : 0}
                  onClick={openFromButton}
                >
                  <Icon name="imgHugeiconsStrokeRoundedArrowsArrowLeftRight" />
                </Button>
              </div>
            </div>
            <div
              className="welcome-copy"
              aria-hidden={expanded}
              inert={expanded}
            >
              <div
                className="chat-loading-content expert-role-slot"
                aria-hidden={loading}
                inert={loading}
              >
                <Button
                  variant="secondary"
                  className="expert-role"
                  aria-label={`当前专家：${selected.name}，${selected.role}，点击切换`}
                  onClick={openFromButton}
                >
                  {selected.role}
                  <Icon name="imgHugeiconsStrokeRoundedArrowsArrowRight2" />
                </Button>
              </div>
              <div className="expert-heading-slot">
                <h1 className="chat-loading-content" aria-hidden={loading}>
                  今天要完成什么工作？
                </h1>
                <div className="chat-loading-skeleton" aria-hidden="true">
                  <Skeleton className="h-10 w-[360px]" />
                </div>
              </div>
            </div>
          </>
        )}
        <span
          className="sr-only"
          role="status"
          aria-live="polite"
          aria-hidden={loading}
        >
          当前对话专家：{selected.name}，{selected.role}
        </span>
        <ExpertDirectory
          value={directoryDraft}
          onValueChange={setDirectoryDraft}
          search={directorySearch}
          onSearchChange={setDirectorySearch}
          onConfirm={() => {
            onSelect(directoryDraft)
            closeDirectory(directoryDraft)
          }}
          finalFocus={() =>
            expanded
              ? (optionRefs.current.get(selectedId) ?? triggerRef.current)
              : triggerRef.current
          }
        />
      </div>
    </Dialog>
  )
}
