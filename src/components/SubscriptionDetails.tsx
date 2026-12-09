import { Button } from "@/components/ui/button"
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card"
import { Icon } from "@/components/shared"

const allowances = [
  ["AI积分", "1,604/100,000"],
  ["线索量", "0/100"],
  ["社媒账号数", "3/100"],
  ["社媒平台数", "2/6"],
  ["用户账号数", "1/1"],
] as const

export function SubscriptionDetails() {
  return (
    <HoverCard>
      <HoverCardTrigger delay={0} render={<Button variant="ghost" size="xs" />}>
        套餐详情
        <Icon name="imgHugeiconsStrokeRoundedArrowsChevronRight" size={12} />
      </HoverCardTrigger>
      <HoverCardContent
        align="end"
        alignOffset={0}
        className="w-60 p-1 ring-border"
        aria-label="套餐用量详情"
      >
        <dl>
          {allowances.map(([label, value]) => (
            <div
              key={label}
              className="flex h-8 items-center justify-between px-1 py-1.5 leading-5"
            >
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
        <img
          src={`${import.meta.env.BASE_URL}assets/package-details-divider.svg`}
          alt=""
          width={232}
          height={16}
          className="block"
        />
        <div className="px-1.5 pb-1.5">
          <Button variant="secondary" className="h-8 w-full rounded-lg">
            前往页面详情
          </Button>
        </div>
      </HoverCardContent>
    </HoverCard>
  )
}
