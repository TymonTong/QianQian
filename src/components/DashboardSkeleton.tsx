import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { Surface } from "@/components/shared"

function TextPlaceholder({ width = "w-24" }: { width?: string }) {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className={`h-3 ${width}`} />
      <Skeleton className="h-5 w-20" />
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <>
      <Surface className="account-overview" aria-hidden="true">
        <div className="account-profile">
          <div className="account-identity">
            <span className="block size-10 shrink-0">
              <Skeleton className="size-full rounded-full" />
            </span>
            <TextPlaceholder width="w-28" />
          </div>
          <div className="profile-shortcuts">
            <Skeleton className="h-8 w-60" />
            <Skeleton className="h-8 w-60" />
          </div>
        </div>
        <div className="account-divider bg-border" />
        <div className="subscription">
          <div className="flex items-center justify-between">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-3 w-64" />
            </div>
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-10 w-full rounded-lg" />
        </div>
        <div className="account-divider bg-border" />
        <div className="account-service">
          <div className="manager-info">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-3 w-56" />
            </div>
            <TextPlaceholder width="w-24" />
          </div>
          <Skeleton className="size-[100px] rounded-lg" />
        </div>
      </Surface>
      <Surface className="business-overview" aria-hidden="true">
        <div className="panel-heading">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-8 w-[164px] rounded-lg" />
        </div>
        <div className="business-body">
          <div className="flex h-[266px] w-[420px] shrink-0 flex-col justify-between">
            <Skeleton className="h-[108px] w-full rounded-lg" />
            <Skeleton className="h-6 w-4/5" />
            <div className="grid grid-cols-2 gap-8">
              <TextPlaceholder width="w-16" />
              <TextPlaceholder width="w-16" />
            </div>
            <Skeleton className="h-9 w-[76px] rounded-lg" />
          </div>
          <div className="metric-grid">
            {Array.from({ length: 4 }, (_, index) => (
              <Card key={index} className="metric-card gap-0">
                <Skeleton className="h-5 w-20" />
                <div className="grid grid-cols-2 gap-8">
                  <TextPlaceholder />
                  <TextPlaceholder />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Surface>
      <div className="dashboard-bottom" aria-hidden="true">
        <Surface className="exposure-panel">
          <div className="chart-heading">
            <div className="flex gap-4">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-16" />
            </div>
            <Skeleton className="h-8 w-[164px] rounded-lg" />
          </div>
          <Skeleton className="chart-skeleton mt-4 w-full rounded-lg" />
        </Surface>
        <Surface className="services-panel">
          {Array.from({ length: 4 }, (_, index) => (
            <div key={index} className="flex h-16 items-center gap-3 px-4">
              <Skeleton className="size-10 shrink-0 rounded-lg" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-3 w-40" />
              </div>
              <Skeleton className="size-4" />
            </div>
          ))}
        </Surface>
      </div>
    </>
  )
}
