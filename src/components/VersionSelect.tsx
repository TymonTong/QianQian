import { useRef } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export type PrototypeVersion = "1" | "2" | "3" | "4" | "5"
export const prototypeVersionLabels: Record<PrototypeVersion, string> = {
  "1": "初始优化版",
  "2": "版本1",
  "3": "版本2",
  "4": "版本3",
  "5": "版本V1.1",
}
const versions = (Object.keys(prototypeVersionLabels) as PrototypeVersion[]).map((value) => ({
  value,
  label: prototypeVersionLabels[value],
}))

export function VersionSelect({
  value,
  onChange,
}: {
  value: PrototypeVersion
  onChange: (value: PrototypeVersion) => void
}) {
  const changed = useRef(false)
  return (
    <Select
      items={versions}
      value={value}
      onOpenChange={(open, details) => {
        if (open) changed.current = false
        else if (details.reason === "item-press" && !changed.current) onChange(value)
      }}
      onValueChange={(next) => {
        changed.current = true
        if (next === "1" || next === "2" || next === "3" || next === "4" || next === "5") onChange(next)
      }}
    >
      <SelectTrigger
        className="w-28 shrink-0 bg-background"
        aria-label="选择页面版本"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent align="end" alignItemWithTrigger={false}>
        {versions.map((version) => (
          <SelectItem
            key={version.value}
            value={version.value}
          >
            {version.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
