import { useEffect, useRef, useState, type CSSProperties } from "react"
import { experts, expertGreetings, expertAnimations, expertPosters, expertVideos, expertVideoOrigins, type ExpertId } from "@/data/experts"
import { finalRoleCards as roles } from "@/data/final-roles"
import { ExpertAnimation } from "@/components/ExpertAnimation"
import { ExpertDirectory } from "@/components/ExpertDirectory"
import { Button } from "@/components/ui/button"
import { Dialog, DialogTrigger } from "@/components/ui/dialog"
import { FieldLabel } from "@/components/ui/field"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

const base = `${import.meta.env.BASE_URL}assets/final/`


export function FinalRoleSwitcher({ playback, value, onValueChange, previewCards = false }: {
  playback: number
  value: ExpertId
  onValueChange: (id: ExpertId) => void
  previewCards?: boolean
}) {
  const [cardsOpen, setExpanded] = useState(false)
  const expanded = cardsOpen || previewCards
  const [dialogOpen, setDialogOpen] = useState(false)
  const [draft, setDraft] = useState(value)
  const [search, setSearch] = useState("")
  const [replay, setReplay] = useState(0)
  const [waitingToPlay, setWaitingToPlay] = useState(false)
  const [previousValue, setPreviousValue] = useState(value)
  if (previousValue !== value) {
    setPreviousValue(value)
    setWaitingToPlay(true)
  }
  const hoverRegion = useRef<HTMLDivElement>(null)
  const hoverLocked = useRef(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const selected = experts.find((expert) => expert.id === value)!
  const selectedCard = roles.find((role) => role.id === value)
  const currentCard = selectedCard ?? { id: value, name: selected.name, role: selected.role, image: selected.image ?? "", width: 150, height: 112.5, offset: 0, top: 7.5 }
  const orderedRoles = [currentCard, ...roles.filter((role) => role.id !== value)]
  function openCards() {
    setExpanded(true)
  }
  useEffect(() => {
    if (!waitingToPlay || expanded) return
    const styles = getComputedStyle(hoverRegion.current!)
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0
      : parseFloat(styles.getPropertyValue("--role-return-ms")) + parseFloat(styles.getPropertyValue("--role-resize-ms"))
    const timer = window.setTimeout(() => {
      setWaitingToPlay(false)
      setReplay((previous) => previous + 1)
    }, duration)
    return () => window.clearTimeout(timer)
  }, [waitingToPlay, expanded, value])
  function select(id: ExpertId) {
    hoverLocked.current = true
    setExpanded(false)
    setWaitingToPlay(true)
    onValueChange(id)
  }
  return (
    <Dialog open={dialogOpen} onOpenChange={(open) => {
      setDialogOpen(open)
      if (open) { setDraft(value); setSearch(""); setExpanded(false); hoverLocked.current = true }
    }}>
      <div className="v2-hero-intro final-role-intro" data-expanded={expanded}
        onKeyDown={(event) => { if (event.key === "Escape") { setExpanded(false); trigger.current?.focus() } }}>
        <div ref={hoverRegion} className="final-role-hover" data-expanded={expanded} style={{ "--role-count": orderedRoles.length } as CSSProperties}
          onPointerLeave={() => { hoverLocked.current = false; setExpanded(false) }}
          onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setExpanded(false) }}>
          <Button ref={trigger} variant="ghost" className="final-person-trigger" aria-label={`切换人物，当前${selected.name}，${currentCard.role}`}
            onPointerEnter={(event) => { if (event.pointerType !== "touch" && !hoverLocked.current && !dialogOpen) openCards() }}
            aria-expanded={expanded} aria-controls="final-role-options" tabIndex={expanded ? -1 : 0}
            onClick={openCards}>
          </Button>
          <div id="final-role-options" className="final-role-options">
            <RadioGroup name="final-home-role" value={value} onValueChange={select} aria-label="选择工作助手" className="final-role-cards" inert={!expanded} aria-hidden={!expanded}>
              {orderedRoles.map((role, rank) => <FieldLabel key={role.id} className="final-role-card" data-current={role.id === value}
                style={{ "--role-rank": rank, "--portrait-width": role.width + "px", "--portrait-height": role.height + "px", "--portrait-offset": role.offset + "px", "--portrait-top": role.top + "px" } as CSSProperties}
                onClick={(event) => {
                  if (!(event.target as HTMLElement).closest("[data-slot=radio-group-item]") && value === role.id) select(role.id)
                }}>
                <span className="sr-only"><RadioGroupItem value={role.id} aria-label={`${role.name}，${role.role}`} /></span>
                <span className="final-role-portrait">
                  {role.id === value && expertAnimations[value] && !waitingToPlay ? <ExpertAnimation playback={playback + replay} video={expertVideos[value]!}
                    localVideo={expertVideoOrigins[value]} src={expertAnimations[value]!} poster={expertPosters[value]!}
                    width={200} height={150} alt="" fetchPriority="high" />
                    : <img src={expertPosters[role.id] ?? (role.image.startsWith("data:") ? role.image : base + role.image)} width={role.width} height={role.height} alt="" />}
                </span>
                <span className="final-role-caption"><strong>{role.name}</strong><span>{role.role}</span></span>
              </FieldLabel>)}
            </RadioGroup>
            <DialogTrigger inert={!expanded} aria-hidden={!expanded} render={<Button variant="ghost" className="final-more-roles" style={{ "--role-count": orderedRoles.length } as CSSProperties} />}>
              更多角色<img src={base + "fc94f3039fe04838.svg"} width={16} height={16} alt="" />
            </DialogTrigger>
          </div>
        </div>
        <h1 aria-hidden={expanded}>{expertGreetings[value] ?? "今天有什么需要我帮忙的？"}</h1>
      </div>
      <ExpertDirectory value={draft} onValueChange={setDraft} search={search} onSearchChange={setSearch}
        onConfirm={() => { select(draft); setDialogOpen(false) }} finalFocus={trigger} />
    </Dialog>
  )
}
