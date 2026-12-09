import { Card } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

export function ExpertSkeleton() {
  return (
    <div className="chat-loading-skeleton expert-skeleton" aria-hidden="true">
      {[2, 1, 0].map((rank) => (
        <Card
          key={rank}
          className="expert-skeleton-card gap-2 rounded-xl p-1 pb-3 ring-border"
          style={{
            transform: `translateX(${rank * 3}px) rotate(${rank * 6}deg)`,
          }}
        >
          <Skeleton className="h-[90px] w-[120px] shrink-0 rounded-lg" />
          <div className="flex h-9 flex-col items-center justify-center gap-1">
            <Skeleton className="h-4 w-7" />
            <Skeleton className="h-3 w-20" />
          </div>
        </Card>
      ))}
      <Skeleton className="expert-role-skeleton h-9 w-[123px] rounded-full" />
    </div>
  )
}

export function PromptSkeleton() {
  return (
    <div className="chat-loading-skeleton" aria-hidden="true">
      <div className="prompt-categories flex items-center gap-3">
        {[0, 1, 2].map((index) => (
          <Skeleton key={index} className="h-8 w-24 rounded-full" />
        ))}
      </div>
      <ul className="prompt-list">
        {["w-3/4", "w-1/2", "w-11/12", "w-4/5"].map((width) => (
          <li key={width} className="flex items-center px-3">
            <Skeleton className={`h-4 ${width}`} />
          </li>
        ))}
      </ul>
    </div>
  )
}
