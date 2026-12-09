import { differenceInCalendarDays, format } from "date-fns"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import {
  periodLabel,
  trendData,
  trendMetrics,
  type SelectedPeriod,
  type TrendMetric,
} from "@/data/dashboard-mock"

export function DashboardTrendChart({
  metric,
  period,
  now,
}: {
  metric: TrendMetric
  period: SelectedPeriod
  now: Date
}) {
  const data = trendData(period.range, metric, now)
  const { label, unit } = trendMetrics[metric]
  const config = {
    value: { label, color: "var(--primary)" },
  } satisfies ChartConfig
  const maximum = Math.max(1, ...data.map((point) => point.value))
  const magnitude = 10 ** Math.floor(Math.log10(maximum))
  const upper = Math.max(
    5,
    Math.ceil((Math.ceil(maximum / (magnitude / 2)) * (magnitude / 2)) / 5) * 5
  )
  const yTicks = Array.from({ length: 6 }, (_, index) => (upper * index) / 5)
  const span = data.length
    ? differenceInCalendarDays(data[data.length - 1].time, data[0].time)
    : 0
  const tickCount = Math.min(data.length, span > 0 && span <= 3 ? 8 : 10)
  const xTicks =
    tickCount > 1
      ? Array.from(
          { length: tickCount },
          (_, index) =>
            data[Math.round((index * (data.length - 1)) / (tickCount - 1))].time
        )
      : data.map((point) => point.time)

  return (
    <ChartContainer
      config={config}
      className="dashboard-trend-chart"
      aria-label={`${label}趋势图，${periodLabel(period.range)}，合计 ${data.reduce((total, point) => total + point.value, 0).toLocaleString("zh-CN")} ${unit}`}
      data-metric={metric}
      data-period={period.preset}
      data-range-start={data[0]?.date}
      data-range-end={data[data.length - 1]?.date}
      data-last-updated={data[data.length - 1]?.dateLabel}
    >
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{ top: 6, right: 20, bottom: 0, left: 0 }}
      >
        <CartesianGrid
          vertical={false}
          stroke="var(--border)"
          strokeOpacity={0.5}
        />
        <XAxis
          dataKey="time"
          type="number"
          scale="time"
          domain={
            data.length === 1
              ? [data[0].time - 150000, data[0].time + 150000]
              : ["dataMin", "dataMax"]
          }
          ticks={xTicks}
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          height={30}
          tickFormatter={(time: number) =>
            format(
              time,
              span === 0 ? "HH:mm" : span <= 3 ? "MM/dd HH:mm" : "MM/dd"
            )
          }
        />
        <YAxis
          tickLine={false}
          axisLine={false}
          tickMargin={10}
          width={48}
          domain={[0, upper]}
          ticks={yTicks}
          allowDecimals={false}
          tickFormatter={(value: number) =>
            value >= 10000
              ? `${Number((value / 10000).toFixed(1))}万`
              : value >= 1000
                ? `${Number((value / 1000).toFixed(1))}千`
                : value.toLocaleString("zh-CN")
          }
        />
        <ChartTooltip
          isAnimationActive={false}
          offset={8}
          cursor={{
            stroke: "var(--border)",
            strokeDasharray: "3 3",
            strokeWidth: 1,
          }}
          content={
            <ChartTooltipContent
              hideIndicator
              className="trend-tooltip gap-2 border-border p-3 shadow-lg"
              labelClassName="font-normal text-muted-foreground"
              labelFormatter={(_label, items) =>
                items[0]?.payload.dateLabel ?? _label
              }
              formatter={(value) => (
                <div className="flex items-center gap-1 leading-4 font-normal">
                  <span className="text-muted-foreground">{label}</span>
                  <span>
                    {typeof value === "number"
                      ? value.toLocaleString("zh-CN")
                      : String(value)}
                    {unit}
                  </span>
                </div>
              )}
            />
          }
        />
        <Area
          type="linear"
          dataKey="value"
          stroke="var(--color-value)"
          strokeWidth={1.5}
          fill="var(--qianqian-200)"
          fillOpacity={0.2}
          dot={data.length === 1 ? { r: 4 } : false}
          activeDot={{
            r: 5,
            fill: "var(--color-value)",
            stroke: "white",
            strokeWidth: 2,
          }}
          isAnimationActive={false}
        />
      </AreaChart>
    </ChartContainer>
  )
}

export default DashboardTrendChart
