import { expertDirectory, expertLabel, type ExpertId } from "@/data/experts"
import { v2Assets as a } from "@/data/v2-assets"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Glyph } from "@/components/v2/V2Shared"

export function ExpertSelect({ value, onValueChange, avatarOnly = false }: {
  value: ExpertId
  onValueChange: (value: ExpertId) => void
  avatarOnly?: boolean
}) {
  const choices = (["market", "legal", "business", "customer", "product", "social", "content", "resources", "data", "after-sales"] as const)
    .map((id) => expertDirectory.find((expert) => expert.id === id)!)
  const selected = expertDirectory.find((expert) => expert.id === value)!
  return (
    <Select value={value} onValueChange={(id) => id && onValueChange(id as ExpertId)}
      items={choices.map((expert) => ({ value: expert.id, label: expertLabel(expert.id) }))}>
      <SelectTrigger render={<Button variant={avatarOnly ? "ghost" : "secondary"} />}
        aria-label={avatarOnly ? `切换人物，当前${expertLabel(value)}` : "当前专家"}
        className={avatarOnly ? "v2-compact-avatar" : "final-role-select bg-secondary"}>
        {avatarOnly ? <img src={selected.avatar} alt="" width={32} height={32} />
          : <><SelectValue /><Glyph src={a.composer.imgHugeiconsStrokeRoundedArrowsChevronDown} /></>}
      </SelectTrigger>
      <SelectContent align="start" alignItemWithTrigger={false} sideOffset={4}
        className="expert-select-content w-max min-w-[178px] rounded-lg border border-border p-1 shadow-md ring-0">
        {choices.map((expert) => (
          <SelectItem key={expert.id} value={expert.id} className="h-10 rounded-sm pl-1 pr-8 font-medium">
            <span className="flex items-center gap-1">
              <img src={expert.avatar} alt="" width={24} height={24} className="size-6 shrink-0 rounded-full object-cover" />
              <span>{expertLabel(expert.id)}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
