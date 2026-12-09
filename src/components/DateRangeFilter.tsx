import { useState } from "react"
import { format, startOfDay } from "date-fns"
import type { DateRange } from "react-day-picker"
import {
  presetPeriod,
  periodLabel,
  type SelectedPeriod,
} from "@/data/dashboard-mock"
import { Button } from "@/components/ui/button"
import DateRangeCalendar from "@/components/DateRangeCalendar"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

export function DateRangeFilter({
  label,
  value,
  onChange,
}: {
  label: string
  value: SelectedPeriod
  onChange: (period: SelectedPeriod) => void
}) {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<DateRange | undefined>(value.range)
  const complete = draft?.from && draft.to

  return (
    <div className="flex items-center gap-3">
      {value.preset === "custom" && (
        <span className="text-xs whitespace-nowrap text-muted-foreground">
          {periodLabel(value.range)}
        </span>
      )}
      <Popover
        open={open}
        onOpenChange={(nextOpen) => {
          if (nextOpen) setDraft({ ...value.range })
          setOpen(nextOpen)
        }}
      >
        <Tabs
          value={value.preset}
          className="date-tabs"
          onValueChange={(preset) => {
            if (preset === "week" || preset === "month") {
              onChange(presetPeriod(preset))
              setOpen(false)
            }
          }}
        >
          <TabsList className="w-full" aria-label={label}>
            <TabsTrigger value="week">本周</TabsTrigger>
            <TabsTrigger value="month">本月</TabsTrigger>
            <PopoverTrigger
              render={<TabsTrigger value="custom" />}
              title={
                value.preset === "custom" ? periodLabel(value.range) : undefined
              }
            >
              自定义
            </PopoverTrigger>
          </TabsList>
        </Tabs>
        <PopoverContent
          align="end"
          className="w-auto gap-0 p-0"
          aria-label={`${label}自定义日期`}
        >
          <PopoverHeader className="border-b px-4 py-3">
            <PopoverTitle>选择时间范围</PopoverTitle>
            <PopoverDescription>
              选好开始和结束日期后，点击确认应用。
            </PopoverDescription>
          </PopoverHeader>
          <DateRangeCalendar
            draft={draft}
            onChange={setDraft}
            defaultMonth={value.range.from}
          />
          <div className="flex items-center justify-between gap-6 border-t px-4 py-3">
            <span className="text-xs text-muted-foreground" aria-live="polite">
              {draft?.from
                ? `${format(draft.from, "yyyy/MM/dd")} — ${draft.to ? format(draft.to, "yyyy/MM/dd") : "请选择结束日期"}`
                : "请选择开始和结束日期"}
            </span>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => setOpen(false)}>
                取消
              </Button>
              <Button
                disabled={!complete}
                onClick={() => {
                  if (!draft?.from || !draft.to) return
                  onChange({
                    preset: "custom",
                    range: {
                      from: startOfDay(draft.from),
                      to: startOfDay(draft.to),
                    },
                  })
                  setOpen(false)
                }}
              >
                确认
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}
