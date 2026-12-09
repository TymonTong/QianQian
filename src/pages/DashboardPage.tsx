import { lazy, Suspense, useEffect, useState } from "react"
import { assets } from "@/data/assets"
import { serviceEntries } from "@/data/dashboard"
import {
  businessMetrics,
  presetPeriod,
  trendMetrics,
  type TrendMetric,
  MOCK_REFRESH_INTERVAL,
} from "@/data/dashboard-mock"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Icon, Surface, UserAvatar } from "@/components/shared"
import { SubscriptionDetails } from "@/components/SubscriptionDetails"
import { DashboardSkeleton } from "@/components/DashboardSkeleton"
import { DateRangeFilter } from "@/components/DateRangeFilter"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item"

const DashboardTrendChart = lazy(
  () => import("@/components/DashboardTrendChart")
)

function AccountOverview() {
  return (
    <Surface className="account-overview" aria-label="账户概览">
      <div className="account-profile">
        <div className="account-identity">
          <UserAvatar large />
          <div>
            <div className="account-number">13012345678</div>
            <small>租户超管</small>
          </div>
        </div>
        <div className="profile-shortcuts">
          <Button variant="ghost" className="bg-[var(--sidebar)]">
            <span>
              <Icon name="imgHugeiconsStrokeRoundedBusinessBuilding" />
              企业资料
            </span>
            <Icon name="imgHugeiconsStrokeRoundedSystemCheck" size={14} />
          </Button>
          <Button variant="ghost" className="bg-[var(--sidebar)]">
            <span>
              <Icon name="imgHugeiconsStrokeRoundedDevelopmentPackage" />
              产品库
            </span>
            <Badge
              variant="secondary"
              className="bg-orange-100 text-orange-600"
            >
              待完善
            </Badge>
          </Button>
        </div>
      </div>
      <img
        className="account-divider"
        src={assets.dashboard.imgVector6099}
        alt=""
      />
      <div className="subscription">
        <div className="subscription-heading">
          <div>
            <h2>套餐管理</h2>
            <div className="expiry">
              2026-12-23 到期（还剩 19 天）
              <Button
                variant="link"
                size="xs"
                className="h-4 p-0 text-orange-600"
              >
                申请续费
              </Button>
            </div>
          </div>
          <SubscriptionDetails />
        </div>
        <div className="subscription-banner">
          <span>云手机不够用？可以试试我们的云手机增量包！</span>
          <Button
            variant="ghost"
            size="icon"
            className="-mr-2"
            aria-label="查看云手机增量包"
          >
            <Icon name="imgHugeiconsStrokeRoundedArrowsChevronRight1" />
          </Button>
        </div>
      </div>
      <img
        className="account-divider"
        src={assets.dashboard.imgVector6099}
        alt=""
      />
      <div className="account-service">
        <div className="manager-info">
          <div>
            <h2>专属服务经理</h2>
            <small>扫码添加专属服务经理享受1v1专属服务</small>
          </div>
          <div>
            <small>服务经理联系方式</small>
            <div className="manager-phone">
              18088888888
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label="复制服务经理联系方式"
              >
                <Icon name="imgHugeiconsStrokeRoundedDesignCopy" />
              </Button>
            </div>
          </div>
        </div>
        <div className="manager-qr">
          <div>
            <img
              src={assets.dashboard.img8Eb33708E1Fefdaa3F46Ea4210E48070Origin1}
              alt="专属服务经理二维码"
            />
          </div>
        </div>
      </div>
    </Surface>
  )
}

function BusinessOverview({ now }: { now: Date }) {
  const [period, setPeriod] = useState(() => presetPeriod("week"))
  const appliedPeriod =
    period.preset === "custom" ? period : presetPeriod(period.preset, now)
  const metrics = businessMetrics(appliedPeriod.range, now)
  return (
    <Surface className="business-overview">
      <div className="panel-heading">
        <h1>业务总览</h1>
        <DateRangeFilter
          value={appliedPeriod}
          onChange={setPeriod}
          label="业务总览时间范围"
        />
      </div>
      <div className="business-body">
        <div className="acquisition">
          <img
            src={assets.dashboard.imgAcquisitionArtwork}
            alt="智能获客"
            width={420}
            height={110}
            className="block h-[110px] w-[420px] shrink-0"
          />
          <div className="acquisition-copy">
            <h2>智能获客&amp;为您的企业自动匹配海外买家</h2>
            <div className="acquisition-facts">
              <div>
                <small>数据覆盖</small>
                <p>全球90%主要市场国家</p>
              </div>
              <div>
                <small>定制服务</small>
                <p>1V1海外买家自动匹配</p>
              </div>
            </div>
          </div>
          <Button size="lg">立即查看</Button>
        </div>
        <div className="metric-grid">
          {metrics.map((metric) => (
            <Card key={metric.title} className="metric-card gap-0">
              <div className="metric-background">
                <img src={metric.background} alt="" />
                <div />
              </div>
              <h2>
                {metric.title}
                <Icon
                  name="imgMetricChevronRight"
                  className="metric-card-arrow"
                />
              </h2>
              <dl>
                {metric.values.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      <strong>{item.value}</strong>
                      <span>{item.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </div>
    </Surface>
  )
}

function ExposureChart({ now }: { now: Date }) {
  const [period, setPeriod] = useState(() => presetPeriod("week"))
  const appliedPeriod =
    period.preset === "custom" ? period : presetPeriod(period.preset, now)
  const [metric, setMetric] = useState<TrendMetric>("exposure")
  return (
    <Surface className="exposure-panel" aria-label="素材数据趋势">
      <div className="chart-heading">
        <Tabs
          value={metric}
          onValueChange={(value) => {
            if (
              value === "exposure" ||
              value === "inquiries" ||
              value === "leads"
            )
              setMetric(value)
          }}
          className="chart-metric-tabs"
        >
          <TabsList
            variant="line"
            className="items-start p-0 group-data-horizontal/tabs:h-full"
            aria-label="业务指标"
          >
            {(["exposure", "inquiries", "leads"] as const).map((item) => (
              <TabsTrigger
                key={item}
                value={item}
                className="h-[52px] flex-none px-[9px] py-[13px] text-base leading-6 text-muted-foreground group-data-horizontal/tabs:after:-inset-x-px group-data-horizontal/tabs:after:h-px"
              >
                {trendMetrics[item].label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
        <DateRangeFilter
          value={appliedPeriod}
          onChange={setPeriod}
          label="趋势图时间范围"
        />
      </div>
      <Suspense fallback={<Skeleton className="chart-skeleton mt-4 w-full" />}>
        <DashboardTrendChart metric={metric} period={appliedPeriod} now={now} />
      </Suspense>
    </Surface>
  )
}

function ServiceEntries() {
  return (
    <Surface className="services-panel" aria-label="快捷服务">
      {serviceEntries.map((entry, index) => (
        <Item
          render={<button type="button" />}
          className="service-entry flex-nowrap gap-2 bg-sidebar hover:bg-muted"
          key={index}
        >
          <div>
            <ItemMedia
              variant="image"
              className="group-has-data-[slot=item-description]/item:translate-y-0 group-has-data-[slot=item-description]/item:self-center"
            >
              <img src={entry.image} alt="" width={40} height={40} />
            </ItemMedia>
            <ItemContent className="w-[210px] flex-none">
              <ItemTitle className="leading-5">{entry.title}</ItemTitle>
              <ItemDescription className="text-xs leading-4">
                {entry.description}
              </ItemDescription>
            </ItemContent>
          </div>
          <ItemActions>
            <Icon name="imgHugeiconsStrokeRoundedArrowsChevronRight1" />
          </ItemActions>
        </Item>
      ))}
    </Surface>
  )
}

// Pass the real request's loading state when connecting an API.
// Until then, show the skeleton for 800ms on entry to preview the loading flow.
export function DashboardPage({ loading }: { loading?: boolean }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!document.hidden) setNow(new Date())
    }, MOCK_REFRESH_INTERVAL)
    return () => window.clearInterval(timer)
  }, [])
  const [previewLoading, setPreviewLoading] = useState(true)
  const isLoading = loading ?? previewLoading

  useEffect(() => {
    if (loading !== undefined) return
    const timer = window.setTimeout(() => setPreviewLoading(false), 800)
    return () => window.clearTimeout(timer)
  }, [loading])

  return (
    <div
      className="dashboard-page"
      role="region"
      aria-label="工作台内容"
      aria-busy={isLoading}
      data-state={isLoading ? "loading" : "ready"}
    >
      {isLoading && (
        <span className="sr-only" role="status">
          工作台内容正在加载
        </span>
      )}
      <div
        className="dashboard-layer dashboard-skeleton-layer"
        aria-hidden="true"
      >
        <DashboardSkeleton />
      </div>
      <div
        className="dashboard-layer dashboard-content-layer"
        aria-hidden={isLoading}
        inert={isLoading}
      >
        <AccountOverview />
        <BusinessOverview now={now} />
        <div className="dashboard-bottom">
          <ExposureChart now={now} />
          <ServiceEntries />
        </div>
      </div>
    </div>
  )
}
