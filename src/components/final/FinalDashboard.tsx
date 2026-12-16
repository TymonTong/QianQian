import { useEffect, useRef, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { Image02Icon } from "@hugeicons/core-free-icons"
import { assets } from "@/data/assets"
import { v2Assets as a } from "@/data/v2-assets"
import { finalAssets as f } from "@/data/final-assets"
import { finalChannels, finalConclusions, finalMetrics, type FinalModule } from "@/data/final-navigation"
import type { ExpertId } from "@/data/experts"
import { presetPeriod } from "@/data/dashboard-mock"
import { expertPrompts } from "@/data/home-prompts"
import { ExpertSelect } from "@/components/ExpertSelect"
import { AigcContentDashboard } from "./AigcContentDashboard"
import { DataCockpit } from "./DataCockpit"
import { FinalRoleSwitcher } from "./FinalRoleSwitcher"
import { FinalFloatingComposer } from "./FinalFloatingComposer"
import { WorkbenchGuide } from "./WorkbenchGuide"
import { Glyph } from "@/components/v2/V2Shared"
import { DateRangeFilter } from "@/components/DateRangeFilter"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { Table, TableHeader, TableBody, TableFooter, TableRow, TableHead, TableCell } from "@/components/ui/table"

const shortcuts = [
  { label: "生成报表", icon: a.shortcuts.imgHugeiconsStrokeRoundedFilesNote },
  { label: "数据分析", icon: a.shortcuts.imgHugeiconsStrokeRoundedChartsChartNoAxesCombined },
  { label: "视频生成", icon: a.shortcuts.imgHugeiconsStrokeRoundedDevelopmentAiVideo01 },
]
const contentShortcuts = [
  { label: "写视频脚本", icon: a.shortcuts.imgHugeiconsStrokeRoundedFilesNote, prompt: expertPrompts.content[0] },
  { label: "策划混剪", icon: a.shortcuts.imgHugeiconsStrokeRoundedDevelopmentAiVideo01, prompt: expertPrompts.content[1] },
  { label: "生成海报文案", icon: undefined, prompt: expertPrompts.content[2] },
]
const quickActions = [
  { label: "线索待跟进", value: 8, icon: a.quick.imgHugeiconsStrokeRoundedBusinessTarget02, section: "leads" },
  { label: "客户待跟进", value: 12, icon: a.quick.imgHugeiconsStrokeRoundedPeopleUserGroup03, section: "customers" },
  { label: "询盘待跟进", value: 56, icon: a.quick.imgHugeiconsStrokeRoundedCommunicationBubbleChatSpark01, section: "leads" },
  { label: "任务异常", value: 4, icon: a.quick.imgHugeiconsStrokeRoundedDevelopmentCloudAlert, section: "ai" },
] as const

function Advice() {
  function evidence(index: number) {
    const item = finalConclusions[index]
    return (
      <div className="final-evidence" key={index}>
        <span>现象</span><p>{item.observation}</p>
        <span>结论</span><p>{item.conclusion}</p>
      </div>
    )
  }
  return (
    <section className="final-advice" aria-labelledby="final-advice-title">
      <h3 id="final-advice-title">芊芊结论与建议</h3>
      <div className="final-summary">
        <div className="final-advisor"><img src={f.imgImage13513421} width={139} height={93} alt="芊芊的建议" /></div>
        <div>
          <Badge className="final-summary-label">整体结论</Badge>
          <p>近 4 周 TikTok 和「中东市场」账号带询盘的效率最高，「工厂实拍」类内容询盘最多，Facebook 投入产出最低。下周把发布往 TikTok、「中东市场」账号和「工厂实拍」素材倾斜，Facebook 减量。</p>
        </div>
      </div>
      <div className="final-evidence-columns">
        <div>{[0, 1, 2].map(evidence)}</div>
        <div>{[3, 4].map(evidence)}</div>
      </div>
    </section>
  )
}

export function FinalDashboard({ playback, onSend, onOpenModule, expertId, onExpertChange, guideStep, guideViewport, onGuideStep, onGuideClose }: {
  playback: number
  onSend: (value: string) => void
  onOpenModule: (section: FinalModule) => void
  expertId: ExpertId
  onExpertChange: (id: ExpertId) => void
  guideStep: number | null
  guideViewport: HTMLDivElement | null
  onGuideStep: (step: number) => void
  onGuideClose: () => void
}) {
  const [cockpitOpen, setCockpitOpen] = useState(false)
  const [draft, setDraft] = useState("")
  const role = expertId
  const showOverview = role !== "content" || (guideStep !== null && guideStep >= 2)
  const setRole = onExpertChange
  const [roleFading, setRoleFading] = useState(false)
  const [directSwitch, setDirectSwitch] = useState(0)
  const switchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  useEffect(() => () => clearTimeout(switchTimer.current), [])
  function switchFromPicker(id: ExpertId) {
    clearTimeout(switchTimer.current)
    setRoleFading(true)
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 160
    switchTimer.current = setTimeout(() => {
      setRole(id)
      setDirectSwitch((previous) => previous + 1)
      setRoleFading(false)
    }, delay)
  }
  const [period, setPeriod] = useState(() => presetPeriod("week"))
  const factor = period.preset === "month" ? 4 : period.preset === "custom"
    ? Math.max(1, Math.round(((period.range.to?.getTime() ?? 0) - (period.range.from?.getTime() ?? 0)) / 86400000 + 1) / 7)
    : 1
  return (
    <div className="final-dashboard">
      <section className="v2-dashboard-hero" aria-label="芊芊工作助手">
        <div className="final-role-transition" data-fading={roleFading} data-direct={directSwitch > 0}>
          <FinalRoleSwitcher key={directSwitch} playback={playback} value={role} onValueChange={setRole} previewCards={guideStep === 1} />
        </div>
        <FinalFloatingComposer home expertId={role} onSend={onSend} value={draft} onValueChange={setDraft}
          suggestions={expertPrompts[role]}
          compactRoleControl={<ExpertSelect avatarOnly value={role} onValueChange={switchFromPicker} />}
          compactSendIcon={f.compactSendIcon}
          roleControl={<ExpertSelect value={role} onValueChange={switchFromPicker} />} />
        <div className="v2-shortcuts">
          {(role === "content" ? contentShortcuts : shortcuts).map((item) => <Button key={item.label} variant="outline" className="rounded-full shadow-none" onClick={() => setDraft("prompt" in item ? item.prompt : "帮我" + item.label)}>
            {item.icon ? <Glyph src={item.icon} /> : <HugeiconsIcon icon={Image02Icon} size={16} strokeWidth={1.5} />}{item.label}
          </Button>)}
        </div>
      </section>
      {role === "content" && <div hidden={showOverview}><AigcContentDashboard /></div>}
      {showOverview && <div className="final-dashboard-grid">
        <div className="final-primary-column">
          <Card className="final-card final-data">
            <div className="final-card-heading">
              <h2>数据大盘</h2>
              <DataCockpit period={period} factor={factor} open={cockpitOpen} onOpenChange={(open) => {
                setCockpitOpen(open)
                if (!open && guideStep === 3) onGuideStep(4)
              }} />
            </div>
            <div className="final-data-filter">
              <DateRangeFilter label="最终版数据大盘时间范围" value={period} onChange={setPeriod} />
              <span>数据更新时间 12/10 08:32</span>
            </div>
            <div className="final-metrics">
              {finalMetrics.map((item) => (
                <div className="final-metric" key={item.name}>
                  <h3>{item.name}</h3>
                  <div className="final-metric-value"><strong>{Math.round(item.value * factor)}</strong><span>{item.unit}</span></div>
                  <div className="final-metric-comparison">
                    <span>较{period.preset === "month" ? "上月" : "上周"}</span>
                    <b className={item.down ? "v2-down" : "v2-up"}>{Math.round(item.difference * factor)}</b>
                    <Glyph src={item.down ? f.imgHugeiconsStrokeRoundedFinanceTradeDown : f.imgHugeiconsStrokeRoundedFinanceTradeUp} />
                    <span className="final-previous">上{period.preset === "month" ? "月" : "周"}同期 <b>{Math.round(item.previous * factor)}</b></span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
          <Card className="final-card final-conversion" id="final-conversion">
            <div className="final-card-heading">
              <h2>社媒线索转化排行</h2><span className="final-period-caption">数据范围 12/06 – 12/10</span>
            </div>
            <Collapsible defaultOpen className="final-ranking">
              <CollapsibleTrigger render={<Button variant="ghost" className="final-ranking-trigger" />}>
                新增线索<Glyph src={a.composer.imgHugeiconsStrokeRoundedArrowsChevronDown} />
              </CollapsibleTrigger>
              <CollapsibleContent className="final-ranking-content">
              <Table className="final-ranking-table">
                <colgroup>{[56, 160, undefined, undefined, 160, 120, undefined, undefined, 240].map((width, index) => <col key={index} style={{ width }} />)}</colgroup>
                <TableHeader><TableRow>
                  {["", "渠道", "发布", "互动", "询盘", "每10条作品询盘", "转成线索", "询盘转线索", "近8周询盘"].map((label, index) => <TableHead key={index}>{label}</TableHead>)}
                </TableRow></TableHeader>
                <TableBody>
                  {finalChannels.map((row, index) => (
                    <TableRow key={row.name}>
                      <TableCell className="final-row-number">{index + 1}</TableCell><TableCell>{row.name}</TableCell>
                      <TableCell>{Math.round(row.posts * factor)}</TableCell><TableCell>{Math.round(row.interactions * factor)}</TableCell>
                      <TableCell><div className="final-table-comparison">{Math.round(row.inquiries * factor)}<span data-tone={row.tone}>{row.change}</span></div></TableCell>
                      <TableCell>{row.rate}</TableCell><TableCell>{Math.round(row.leads * factor)}</TableCell><TableCell>{row.conversion}</TableCell>
                      <TableCell><img src={index === 3 ? f.imgFrame2147232750 : f.imgFrame2147232749} width={216} height={index === 3 ? 28 : 44} alt={row.name + "近8周询盘趋势"} /></TableCell>
                    </TableRow>
                  ))}
                </TableBody>
                <TableFooter><TableRow><TableCell colSpan={2}>合计</TableCell><TableCell>{Math.round(48 * factor)}</TableCell><TableCell>{Math.round(945 * factor)}</TableCell><TableCell><div className="final-table-comparison">{Math.round(2 * factor)}<span>上周同期 2</span></div></TableCell><TableCell>1.5</TableCell><TableCell>{Math.round(2 * factor)}</TableCell><TableCell>29%</TableCell><TableCell /></TableRow></TableFooter>
              </Table>
              </CollapsibleContent>
            </Collapsible>
            <Advice />
          </Card>
        </div>
        <div className="final-secondary-column">
          <Card className="final-card final-quick">
            <div className="final-card-heading"><h2>快速处理</h2></div>
            <div className="final-quick-grid">
              {quickActions.map((item, index) => (
                <Button key={item.label} variant="ghost" className="final-quick-item" onClick={() => onOpenModule(item.section)}>
                  <span className="final-quick-label"><Glyph src={item.icon} />{item.label}</span>
                  <span className="final-quick-value"><strong>{item.value}</strong>{index === 0 && <span>1条线索长时间未跟进</span>}</span>
                </Button>
              ))}
            </div>
          </Card>
          <Card className="final-acquisition">
            <img src={assets.dashboard.imgAcquisitionArtwork} width={420} height={110} alt="智能获客" />
            <div className="final-acquisition-copy">
              <h2>智能获客&amp;为您的企业自动匹配海外买家</h2>
              <div><p><span>数据覆盖</span><strong>全球90%主要市场国家</strong></p><p><span>定制服务</span><strong>1V1海外买家自动匹配</strong></p></div>
              <Button size="lg" onClick={() => onOpenModule("leads")}>立即体验</Button>
            </div>
          </Card>
        </div>
      </div>}
      {guideViewport && guideStep !== null && <WorkbenchGuide viewport={guideViewport} step={guideStep} onStep={onGuideStep}
        onClose={onGuideClose} cockpitOpen={cockpitOpen} onOpenCockpit={() => setCockpitOpen(true)} />}
    </div>
  )
}
