import { useEffect, useMemo, useState } from "react"
import { format } from "date-fns"
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { v2Assets as a } from "@/data/v2-assets"
import { assets } from "@/data/assets"
import { expertAnimations, expertPosters, expertVideos, expertVideoOrigins, expertLabel } from "@/data/experts"
import { ExpertAnimation } from "@/components/ExpertAnimation"
import { presetPeriod } from "@/data/dashboard-mock"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { DateRangeFilter } from "@/components/DateRangeFilter"
import { V2Composer } from "./V2Composer"
import { Glyph } from "./V2Shared"

const metrics = [
  { label: "新增线索", value: 8, unit: "条", change: 2, previous: 6 },
  { label: "新增客户", value: 2, unit: "家", change: 1, previous: 1 },
  { label: "新增商机", value: 3, unit: "个", change: -8, previous: 11 },
  { label: "新增询盘", value: 5, unit: "条", change: 1, previous: 4 },
  { label: "发布内容", value: 31, unit: "条", change: -8, previous: 39 },
  { label: "新增互动", value: 634, unit: "次", change: -138, previous: 772 },
]
const quick = [
  ["线索待跟进", a.quick.imgHugeiconsStrokeRoundedBusinessTarget02],
  ["客户待跟进", a.quick.imgHugeiconsStrokeRoundedPeopleUserGroup03],
  [
    "询盘待跟进",
    a.quick.imgHugeiconsStrokeRoundedCommunicationBubbleChatSpark01,
  ],
  ["任务异常", a.quick.imgHugeiconsStrokeRoundedDevelopmentCloudAlert],
]

function DataPanel({ title = "数据大盘" }: { title?: string }) {
  const [period, setPeriod] = useState(() => presetPeriod("week"))
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 5000)
    return () => clearInterval(timer)
  }, [])
  const rangeStart = period.range.from?.getTime() ?? 0
  const rangeEnd = Math.max(
    rangeStart + 3600000,
    Math.min(now, (period.range.to?.getTime() ?? rangeStart) + 86400000 - 1)
  )
  const factor =
    period.preset === "month"
      ? 4
      : period.preset === "custom"
        ? Math.max(
            1,
            Math.round(
              ((period.range.to?.getTime() ?? 0) -
                (period.range.from?.getTime() ?? 0)) /
                86400000 +
                1
            ) / 7
          )
        : 1
  const data = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        time: rangeStart + ((rangeEnd - rangeStart) * i) / 89,
        value: Math.round(
          (107 - i * 0.5 + Math.sin(i * 1.41) * 4 + Math.cos(i * 0.77) * 3) *
            (factor > 1 ? 1.25 : 1)
        ),
      })),
    [rangeStart, rangeEnd, factor]
  )
  return (
    <Card className="v2-panel v2-data-panel">
      <div className="v2-panel-heading">
        <h2>{title}</h2>
        <Button
          variant="secondary"
          size="xs"
          onClick={() =>
            document
              .getElementById("v2-attention")
              ?.scrollIntoView({ behavior: "smooth", block: "start" })
          }
        >
          查看全部数据
          <Glyph
            src={a.chartHeader.imgHugeiconsStrokeRoundedArrowsArrowUpRight01}
            size={12}
          />
        </Button>
      </div>
      <DateRangeFilter
        label={`${title}时间范围`}
        value={period}
        onChange={setPeriod}
      />
      <div className="v2-data-body">
        <div className="v2-metric-grid">
          {metrics.map((metric) => (
            <Card key={metric.label} className="v2-metric-tile">
              <h3>{metric.label}</h3>
              <div className="v2-metric-value">
                <strong>
                  {Math.round(metric.value * factor).toLocaleString("zh-CN")}
                </strong>
                <span>{metric.unit}</span>
              </div>
              <div className="v2-metric-comparison">
                <span>较{period.preset === "month" ? "上月" : "上周"}</span>
                <b className={metric.change > 0 ? "v2-up" : "v2-down"}>
                  {Math.round(Math.abs(metric.change) * factor)}
                </b>
                <Glyph
                  src={
                    metric.change > 0
                      ? a.metrics.imgHugeiconsStrokeRoundedFinanceTradeUp
                      : a.metrics.imgHugeiconsStrokeRoundedFinanceTradeDown
                  }
                />
                <span className="v2-previous">
                  {period.preset === "month" ? "上月同期" : "上周同期"}{" "}
                  <b>{Math.round(metric.previous * factor)}</b>
                </span>
              </div>
            </Card>
          ))}
        </div>
        <div className="v2-follower-chart">
          <h3>粉丝新增情况</h3>
          <ChartContainer
            className="v2-chart"
            config={{ value: { label: "粉丝数", color: "var(--primary)" } }}
            aria-label="粉丝新增趋势图"
          >
            <AreaChart
              data={data}
              margin={{ top: 4, left: 0, right: 0, bottom: 0 }}
              accessibilityLayer
            >
              <CartesianGrid
                vertical={false}
                stroke="var(--border)"
                strokeOpacity={0.6}
              />
              <YAxis
                domain={[0, 250]}
                ticks={[0, 50, 100, 150, 200, 250]}
                tickLine={false}
                axisLine={false}
                width={40}
                tickMargin={12}
              />
              <XAxis
                dataKey="time"
                type="number"
                scale="time"
                domain={["dataMin", "dataMax"]}
                ticks={[data[15].time, data[45].time, data[75].time]}
                tickLine={false}
                axisLine={false}
                height={26}
                tickMargin={12}
                tickFormatter={(time) =>
                  format(
                    time,
                    rangeEnd - rangeStart < 86400000 ? "HH:mm" : "MM/dd"
                  )
                }
              />
              <ChartTooltip
                cursor={{ stroke: "var(--border)", strokeDasharray: "3 3" }}
                content={
                  <ChartTooltipContent
                    hideIndicator
                    labelFormatter={(_, items) =>
                      items[0]?.payload.time
                        ? format(items[0].payload.time, "MMM dd, yyyy")
                        : ""
                    }
                  />
                }
              />
              <Area
                isAnimationActive={false}
                type="linear"
                dataKey="value"
                stroke="var(--primary)"
                strokeWidth={1.5}
                fill="var(--qianqian-50)"
                fillOpacity={1}
                dot={false}
                activeDot={{
                  r: 5,
                  fill: "var(--primary)",
                  stroke: "white",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ChartContainer>
        </div>
      </div>
    </Card>
  )
}

export function V2Dashboard({ onSend, playback }: { onSend: (message: string) => void; playback: number }) {
  const [draft, setDraft] = useState("")
  return (
    <div className="v2-dashboard">
      <section className="v2-dashboard-hero" aria-label="芊芊工作助手">
        <div className="v2-hero-intro">
          <div className="v2-hero-person" role="img" aria-label={expertLabel("market")}>
            <ExpertAnimation
              playback={playback}
              video={expertVideos.market!}
              localVideo={expertVideoOrigins.market!}
              src={expertAnimations.market!}
              poster={expertPosters.market!}
              width={200}
              height={150}
              alt=""
              fetchPriority="high"
            />
          </div>
          <h1>老板，今天要完成什么工作？</h1>
        </div>
        <V2Composer
          home
          onSend={onSend}
          value={draft}
          onValueChange={setDraft}
        />
        <div className="v2-shortcuts">
          {[
            ["生成报表", a.shortcuts.imgHugeiconsStrokeRoundedFilesNote],
            [
              "数据分析",
              a.shortcuts.imgHugeiconsStrokeRoundedChartsChartNoAxesCombined,
            ],
            [
              "视频生成",
              a.shortcuts.imgHugeiconsStrokeRoundedDevelopmentAiVideo01,
            ],
          ].map(([label, icon]) => (
            <Button
              key={label}
              variant="outline"
              className="rounded-full shadow-none"
              onClick={() => setDraft(`帮我${label}`)}
            >
              <Glyph src={icon} />
              {label}
            </Button>
          ))}
        </div>
      </section>
      <div className="v2-dashboard-columns">
        <div className="v2-dashboard-primary">
          <DataPanel />
          <section id="v2-attention">
            <DataPanel title="需要关注" />
          </section>
        </div>
        <div className="v2-dashboard-secondary">
          <Card className="v2-panel v2-quick-panel">
            <div className="v2-panel-heading">
              <h2>快速处理</h2>
            </div>
            <div className="v2-quick-grid">
              {quick.map(([label, icon]) => (
                <Button key={label} variant="ghost" className="v2-quick-tile">
                  <Glyph src={icon} />
                  <strong>8</strong>
                  <span>{label}</span>
                </Button>
              ))}
            </div>
          </Card>
          <Card className="v2-panel v2-acquisition-panel">
            <img
              src={assets.dashboard.imgAcquisitionArtwork}
              width={420}
              height={110}
              alt="智能获客"
            />
            <h2>智能获客&amp;为您的企业自动匹配海外买家</h2>
            <div className="v2-acquisition-copy">
              <span>
                <small>数据覆盖</small>全球90%主要市场国家
              </span>
              <span>
                <small>定制服务</small>1V1海外买家自动匹配
              </span>
            </div>
            <Button variant="outline" className="w-fit">
              立即体验
            </Button>
          </Card>
        </div>
      </div>
    </div>
  )
}
