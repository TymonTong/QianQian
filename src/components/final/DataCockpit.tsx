import { periodLabel, type SelectedPeriod } from "@/data/dashboard-mock"
import { finalChannels, finalMetrics } from "@/data/final-navigation"
import { v2Assets } from "@/data/v2-assets"
import { Glyph } from "@/components/v2/V2Shared"
import { Button } from "@/components/ui/button"
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle,
  DialogDescription, DialogClose,
} from "@/components/ui/dialog"
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table"

export function DataCockpit({ period, factor, open, onOpenChange }: {
  period: SelectedPeriod
  factor: number
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger render={<Button variant="ghost" size="xs" />}>
        查看全部数据<Glyph src={v2Assets.chartHeader.imgHugeiconsStrokeRoundedArrowsArrowUpRight01} size={12} />
      </DialogTrigger>
      <DialogContent showCloseButton={false} className="max-h-[calc(100dvh-2rem)] gap-5 overflow-y-auto p-6 sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-xl">数据驾驶舱</DialogTitle>
          <DialogDescription>统计时段 {periodLabel(period.range)}</DialogDescription>
        </DialogHeader>
        <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {finalMetrics.map((metric) => (
            <div key={metric.name} className="rounded-lg bg-muted/60 px-4 py-3">
              <dt className="text-xs text-muted-foreground">{metric.name}</dt>
              <dd className="mt-2 text-xl font-semibold tabular-nums">
                {Math.round(metric.value * factor)}<span className="ml-1 text-xs font-normal text-muted-foreground">{metric.unit}</span>
              </dd>
            </div>
          ))}
        </dl>
        <section className="min-w-0" aria-labelledby="cockpit-channel-title">
          <h3 id="cockpit-channel-title" className="mb-2 font-medium">社媒渠道明细</h3>
          <Table aria-labelledby="cockpit-channel-title" className="tabular-nums">
            <TableHeader><TableRow>
              {["渠道", "发布", "互动", "询盘", "转成线索", "询盘转线索"].map((label) => <TableHead key={label}>{label}</TableHead>)}
            </TableRow></TableHeader>
            <TableBody>
              {finalChannels.map((row) => (
                <TableRow key={row.name}>
                  <TableCell className="font-medium">{row.name}</TableCell>
                  <TableCell>{Math.round(row.posts * factor)}</TableCell>
                  <TableCell>{Math.round(row.interactions * factor)}</TableCell>
                  <TableCell>{Math.round(row.inquiries * factor)}</TableCell>
                  <TableCell>{Math.round(row.leads * factor)}</TableCell>
                  <TableCell>{row.conversion}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </section>
        <DialogClose render={<Button variant="outline" className="justify-self-end" />}>返回工作台</DialogClose>
      </DialogContent>
    </Dialog>
  )
}
