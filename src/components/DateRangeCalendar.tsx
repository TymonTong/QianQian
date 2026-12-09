import { zhCN } from "date-fns/locale"
import type { DateRange } from "react-day-picker"
import { Calendar } from "@/components/ui/calendar"

export default function DateRangeCalendar({
  draft,
  onChange,
  defaultMonth,
}: {
  draft: DateRange | undefined
  onChange: (range: DateRange | undefined) => void
  defaultMonth: Date
}) {
  return (
    <Calendar
      mode="range"
      resetOnSelect
      locale={zhCN}
      weekStartsOn={1}
      numberOfMonths={2}
      disabled={{ after: new Date() }}
      defaultMonth={defaultMonth}
      selected={draft}
      onSelect={onChange}
      className="p-3"
    />
  )
}
