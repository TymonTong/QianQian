import {
  addDays,
  differenceInCalendarDays,
  endOfDay,
  format,
  startOfDay,
  startOfMonth,
  startOfWeek,
} from "date-fns"
import { metrics } from "@/data/dashboard"

export type DatePreset = "week" | "month" | "custom"
export type SelectedPeriod = {
  preset: DatePreset
  range: { from: Date; to: Date }
}
export type TrendMetric = "exposure" | "inquiries" | "leads"

export const trendMetrics = {
  exposure: { label: "素材曝光量", unit: "次" },
  inquiries: { label: "询盘总量", unit: "条" },
  leads: { label: "线索数量", unit: "条" },
} as const

export function presetPeriod(
  preset: "week" | "month",
  today = new Date()
): SelectedPeriod {
  return {
    preset,
    range:
      preset === "week"
        ? {
            from: startOfWeek(today, { weekStartsOn: 1 }),
            to: startOfDay(today),
          }
        : { from: startOfMonth(today), to: startOfDay(today) },
  }
}

export function periodLabel({ from, to }: SelectedPeriod["range"]) {
  return `${format(from, "yyyy/MM/dd")} — ${format(to, "yyyy/MM/dd")}`
}

// Stable records: changing a filter never generates a different random history.
function dailyRecord(date: Date) {
  const day = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
  )
  const seed = (Math.imul(day, 1664525) + 1013904223) >>> 0
  return {
    date,
    tasks: 1 + ((seed >>> 3) % 5),
    pendingTasks: (seed >>> 7) % 3,
    accounts: 1 + ((seed >>> 9) % 5),
    followers: 8000 + ((seed >>> 2) % 16000),
    pendingInquiries: (seed >>> 15) % 9,
    opportunities: 1 + ((seed >>> 18) % 4),
  }
}

function dailyRecords(range: SelectedPeriod["range"]) {
  const count = differenceInCalendarDays(range.to, range.from) + 1
  return Array.from({ length: count }, (_, index) =>
    dailyRecord(addDays(range.from, index))
  )
}

export function businessMetrics(
  range: SelectedPeriod["range"],
  now = new Date()
) {
  const effectiveRange = {
    ...range,
    to: new Date(Math.min(range.to.getTime(), startOfDay(now).getTime())),
  }
  const records = dailyRecords(effectiveRange)
  const readings = intradayReadings(range, now)
  const sum = (key: Exclude<keyof ReturnType<typeof dailyRecord>, "date">) =>
    records.reduce((total, record) => total + record[key], 0)
  const values = [
    [sum("tasks"), sum("pendingTasks")],
    [sum("accounts"), sum("followers") / 10000],
    [
      readings.reduce((total, point) => total + point.inquiries, 0),
      sum("pendingInquiries"),
    ],
    [
      readings.reduce((total, point) => total + point.leads, 0),
      sum("opportunities"),
    ],
  ]
  return metrics.map((card, index) => ({
    ...card,
    values: card.values.map((item, column) => ({
      ...item,
      value:
        index === 1 && column === 1
          ? values[index][column].toFixed(1)
          : values[index][column].toLocaleString("zh-CN"),
    })),
  }))
}

export const MOCK_REFRESH_INTERVAL = 5000
const READING_INTERVAL = 5 * 60 * 1000

function noise(index: number) {
  let seed = Math.imul(index ^ (index >>> 16), 0x45d9f3b)
  seed = Math.imul(seed ^ (seed >>> 16), 0x45d9f3b)
  return ((seed ^ (seed >>> 16)) >>> 0) / 0xffffffff
}

function activity(index: number) {
  const phase = (((index % 720) + 720) % 720) / 720
  return Math.max(
    0.15,
    1.7 +
      Math.sin(index / 72) * 0.35 +
      Math.sin(index / 25) * 0.18 +
      1.8 * Math.exp(-Math.pow((phase - 0.48) / 0.045, 2)) +
      0.85 * Math.exp(-Math.pow((phase - 0.72) / 0.022, 2)) -
      0.9 * Math.exp(-Math.pow((phase - 0.19) / 0.013, 2)) +
      (noise(index) - 0.5) * 0.24
  )
}

function intradayReadings(range: SelectedPeriod["range"], now: Date) {
  const from = startOfDay(range.from).getTime()
  const to = Math.min(endOfDay(range.to).getTime(), now.getTime())
  if (to < from) return []
  const first = Math.floor(from / READING_INTERVAL)
  const last = Math.floor(to / READING_INTERVAL)
  return Array.from({ length: last - first + 1 }, (_, offset) => {
    const index = first + offset
    const fraction = Math.min(
      1,
      Math.max(0, (to - index * READING_INTERVAL + 1) / READING_INTERVAL)
    )
    return {
      time: Math.min((index + 1) * READING_INTERVAL, to),
      exposure: Math.floor(activity(index) * 90 * fraction),
      inquiries: Math.floor(
        Math.max(0, activity(index + 131) * 1.5 + noise(index + 17) * 2) *
          fraction
      ),
      leads: Math.floor(
        Math.max(0, activity(index + 313) * 0.85 + noise(index + 37) * 1.5) *
          fraction
      ),
    }
  })
}

export function trendData(
  range: SelectedPeriod["range"],
  metric: TrendMetric,
  now = new Date()
) {
  const records = intradayReadings(range, now)
  // Keep up to 480 dense points, preserving the sum of every 5-minute reading.
  const bucketSize = Math.max(1, Math.ceil(records.length / 480))
  return Array.from(
    { length: Math.ceil(records.length / bucketSize) },
    (_, index) => {
      const bucket = records.slice(index * bucketSize, (index + 1) * bucketSize)
      const time = bucket[bucket.length - 1].time
      return {
        time,
        date: format(time, "yyyy-MM-dd"),
        dateLabel: format(time, "yyyy/MM/dd HH:mm:ss"),
        value: bucket.reduce((total, record) => total + record[metric], 0),
      }
    }
  )
}
