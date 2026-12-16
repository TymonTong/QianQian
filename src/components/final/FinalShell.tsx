import type { ReactNode } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { v2Assets as a } from "@/data/v2-assets"
import { finalAssets as f } from "@/data/final-assets"
import { finalNavigation, finalSecondaryIcons, type FinalModule } from "@/data/final-navigation"
import { V2Shell } from "@/components/v2/V2Shell"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { UserAvatar } from "@/components/shared"
import { Glyph, IconAction } from "@/components/v2/V2Shared"

const aiMenu = [
  ["新聊天", a.chat.imgHugeiconsStrokeRoundedDevelopmentAiChat02],
  ["定时任务", a.chat.imgHugeiconsStrokeRoundedTimeDateTime],
  ["任务与目标", a.chat.imgHugeiconsStrokeRoundedFilesTaskDone02],
  ["专家", a.chat.imgHugeiconsStrokeRoundedPeopleUserStar01],
  ["工作日志", a.chat.imgHugeiconsStrokeRoundedFilesNotebook01],
  ["插件中心", a.chat.imgHugeiconsStrokeRoundedDevelopmentPuzzle],
  ["产物", a.chat.imgHugeiconsStrokeRoundedDevelopmentPackage01],
  ["记忆", a.chat.imgHugeiconsStrokeRoundedEducationBrain01],
] as const

export function FinalShell({ page, section, selections, onSection, onSelect, onShowGuide, versionControl, children }: {
  page: "dashboard" | "chat"
  section: FinalModule
  selections: Partial<Record<FinalModule, string>>
  onSection: (section: FinalModule) => void
  onSelect: (label: string) => void
  onShowGuide: () => void
  versionControl: ReactNode
  children: ReactNode
}) {
  const module = finalNavigation.find((item) => item.id === section)!
  return (
    <V2Shell
      version="3"
      page={page}
      onNavigate={(page) => onSection(page === "chat" ? "ai" : "home")}
      onNewChat={() => onSelect("新聊天")}
      versionControl={versionControl}
      navigation={{
        overlayScroll: true,
        className: "final-shell" + (page === "chat" ? " final-shell--chat" : ""),
        items: finalNavigation,
        active: section,
        onSelect: (id) => onSection(id as FinalModule),
        secondary: section === "home" ? undefined : {
          title: module.label,
          items: section === "ai" ? aiMenu : module.items.map((label) => [label, <HugeiconsIcon key={label} className="v2-glyph" icon={finalSecondaryIcons[label as keyof typeof finalSecondaryIcons]} size={16} strokeWidth={1.5} />] as const),
          selected: selections[section] ?? module.items[0]!,
          onSelect,
          showFirstTask: section === "ai",
        },
        footer: (
          <div className="final-sidebar-footer">
            <Tooltip>
              <TooltipTrigger render={<Button variant="ghost" size="icon" className="final-account-button" />} aria-label="当前账号 13012345678"><UserAvatar /></TooltipTrigger>
              <TooltipContent side="right">13012345678 · 租户超管</TooltipContent>
            </Tooltip>
            <div className="final-footer-actions">
              <IconAction label="通知" src={a.header.imgHugeiconsStrokeRoundedCommunicationBell} />
              <IconAction label="工作台新手引导" onClick={onShowGuide} src={a.header.imgHugeiconsStrokeRoundedDesignCircleQuestionMark} />
            </div>
          </div>
        ),
        decoration: page === "chat" ? undefined : (
          <picture className="final-top-glow" aria-hidden="true">
            <source media="(prefers-reduced-motion: reduce)" srcSet={f.imgUnion} />
            <img src={f.gradientMotion} width={2080} height={516} alt="" />
          </picture>
        ),
        header: (
          <>
            {versionControl}
            <div className="final-credits">
              <Tooltip>
                <TooltipTrigger render={<Button variant="ghost" className="final-credits-button" />} aria-label="AI积分 21,153">
                  <Glyph src={f.creditsIcon} /><span>21,153</span>
                </TooltipTrigger>
                <TooltipContent>AI积分：21,153</TooltipContent>
              </Tooltip>
            </div>
          </>
        ),
      }}
    >
      {children}
    </V2Shell>
  )
}
