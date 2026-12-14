import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export type PrototypeVersion = "1" | "2" | "3" | "4"
const versions = [
  { value: "1", label: "版本一" },
  { value: "2", label: "版本二" },
  { value: "3", label: "版本三" },
  { value: "4", label: "版本四" },
]

export function VersionSelect({
  value,
  onChange,
}: {
  value: PrototypeVersion
  onChange: (value: PrototypeVersion) => void
}) {
  return (
    <Select
      items={versions}
      value={value}
      onValueChange={(next) => {
        if (next === "1" || next === "2" || next === "3" || next === "4") onChange(next)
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
