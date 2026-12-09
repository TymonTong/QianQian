import { useEffect, useRef, type MouseEvent, type ReactNode } from "react"
import type { Page } from "@/App"
import { assets } from "@/data/assets"
import { expertAnimations } from "@/data/experts"
import { warmExpertAnimations } from "@/lib/expert-animation"
import { Button } from "@/components/ui/button"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Icon, UserAvatar } from "@/components/shared"

const mainMenu = [
  ["工作台", "imgHugeiconsStrokeRoundedInterfaceHome03", "dashboard"],
  ["芊芊agent", "imgHugeiconsStrokeRoundedDevelopmentRobotic", "chat"],
  ["芊芊agent2", "imgHugeiconsStrokeRoundedDevelopmentRobotic", "chat2"],
  ["社媒工作台", "imgHugeiconsStrokeRoundedHealthTabletSmartphone"],
  ["内容素材", "imgHugeiconsStrokeRoundedFilesFolderLibrary"],
  ["智能获客", "imgHugeiconsStrokeRoundedBusinessTarget02"],
  ["客户经营", "imgHugeiconsStrokeRoundedPeopleUserGroup03"],
  ["插件中心", "imgHugeiconsStrokeRoundedDevelopmentPuzzle"],
] as const
const chatMenu = [
  ["新聊天", "imgHugeiconsStrokeRoundedDevelopmentAiChat02"],
  ["任务与目标", "imgHugeiconsStrokeRoundedFilesTaskDone02"],
  ["专家", "imgHugeiconsStrokeRoundedPeopleUserStar01"],
  ["工作日志", "imgHugeiconsStrokeRoundedFilesNotebook01"],
  ["插件中心", "imgHugeiconsStrokeRoundedDevelopmentPuzzle"],
  ["产物", "imgHugeiconsStrokeRoundedDevelopmentPackage01"],
  ["记忆", "imgHugeiconsStrokeRoundedEducationBrain01"],
] as const

export function AppShell({
  page,
  onNavigate,
  children,
}: {
  page: Page
  onNavigate: (page: Page) => void
  children: ReactNode
}) {
  const isChat = page !== "dashboard"
  const contentRef = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!contentRef.current) return
    contentRef.current.scrollTop = 0
    contentRef.current.scrollLeft = 0
  }, [page])

  function navigate(event: MouseEvent<HTMLElement>, target: Page) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    event.preventDefault()
    onNavigate(target)
  }

  return (
    <TooltipProvider>
      <SidebarProvider
        className={`app-shell ${isChat ? "chat-shell" : "dashboard-shell"}`}
      >
        <aside className="app-sidebar" aria-label="主导航">
          <div className="brand-row">
            <a
              className="brand"
              href={import.meta.env.BASE_URL}
              onClick={(e) => {
                e.preventDefault()
                onNavigate("dashboard")
              }}
              aria-label="芊芊 AI 工作台"
            >
              <span className="brand-symbol">
                <img src={assets.dashboard.imgImage174} alt="" />
              </span>
              <img
                className="brand-wordmark"
                src={assets.dashboard.img}
                alt="芊芊 AI"
                width="72"
                height="24"
              />
            </a>
            <Tooltip>
              <TooltipTrigger
                render={<Button variant="ghost" size="icon" />}
                aria-label="联系客服"
              >
                <Icon name="imgHugeiconsStrokeRoundedCommunicationHeadset" />
              </TooltipTrigger>
              <TooltipContent side="right">联系客服</TooltipContent>
            </Tooltip>
          </div>
          <div
            className="sidebar-viewport"
            data-page={isChat ? "chat" : "dashboard"}
          >
            <div
              className="sidebar-panel sidebar-main-panel"
              aria-hidden={page !== "dashboard"}
              inert={page !== "dashboard"}
            >
              <nav className="menu main-menu">
                <SidebarMenu className="gap-1">
                  {mainMenu.map(([label, icon, target]) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        className={`menu-item ${target === page ? "current" : ""}`}
                        isActive={target === page}
                        onPointerEnter={() => {
                          if (target === "chat" || target === "chat2")
                            warmExpertAnimations(
                              Object.values(expertAnimations)
                            )
                        }}
                        onFocus={() => {
                          if (target === "chat" || target === "chat2")
                            warmExpertAnimations(
                              Object.values(expertAnimations)
                            )
                        }}
                        render={
                          target ? (
                            <a
                              href={
                                import.meta.env.BASE_URL +
                                (target === "dashboard" ? "" : target)
                              }
                            />
                          ) : undefined
                        }
                        onClick={
                          target
                            ? (event) => navigate(event, target)
                            : undefined
                        }
                        aria-current={target === page ? "page" : undefined}
                      >
                        <Icon name={icon} />
                        <span>{label}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </nav>
            </div>
            <div
              className="sidebar-panel sidebar-chat-panel"
              aria-hidden={!isChat}
              inert={!isChat}
            >
              <div className="chat-back-row">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      className="menu-item chat-back"
                      render={<a href={import.meta.env.BASE_URL} />}
                      onClick={(event) => navigate(event, "dashboard")}
                    >
                      <Icon name="imgHugeiconsStrokeRoundedArrowsArrowLeft02" />
                      <span>
                        {page === "chat2" ? "芊芊agent2" : "芊芊agent"}
                      </span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
                <img
                  className="sidebar-divider"
                  src={assets.chat.imgScrollButton}
                  alt=""
                />
              </div>
              <nav className="menu chat-menu">
                <SidebarMenu className="gap-1">
                  {chatMenu.map(([label, icon], index) => (
                    <SidebarMenuItem key={label}>
                      <SidebarMenuButton
                        className={`menu-item ${index === 0 ? "current" : ""}`}
                        isActive={index === 0}
                        aria-current={index === 0 ? "page" : undefined}
                      >
                        <Icon name={icon} />
                        <span>{label}</span>
                        {label === "插件中心" && (
                          <Icon name="imgHugeiconsStrokeRoundedArrowsArrowRight01" />
                        )}
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </nav>
              <div className="expert-sidebar">
                <img
                  className="sidebar-divider"
                  src={assets.chat.imgScrollButton}
                  alt=""
                />
                <Tabs defaultValue="expert">
                  <TabsList className="w-full bg-border" aria-label="专家类型">
                    <TabsTrigger value="expert">专家</TabsTrigger>
                    <TabsTrigger value="expert-group">专家组</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              <div className="first-task-row">
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton className="menu-item first-task">
                      <Icon name="imgHugeiconsStrokeRoundedSystemPlusSign" />
                      <span>开始你的第一个任务</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </div>
            </div>
          </div>
        </aside>
        <div className="app-main">
          <header className="topbar">
            <InputGroup className="search-field bg-background">
              <InputGroupAddon>
                <Icon name="imgHugeiconsStrokeRoundedInterfaceSearch01" />
              </InputGroupAddon>
              <InputGroupInput
                id="global-search"
                type="search"
                placeholder="搜索..."
                aria-label="全局搜索"
                autoComplete="off"
              />
            </InputGroup>
            <div className="topbar-actions">
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" className="credits" />}
                  aria-label="积分 21153"
                >
                  <Icon name="imgHugeiconsStrokeRoundedDevelopmentSparkle" />
                  <span>21153</span>
                </TooltipTrigger>
                <TooltipContent side="bottom">AI 积分：21153</TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" size="icon" />}
                  aria-label="帮助中心"
                >
                  <Icon name="imgHugeiconsStrokeRoundedDesignCircleQuestionMark" />
                </TooltipTrigger>
                <TooltipContent side="bottom">帮助中心</TooltipContent>
              </Tooltip>
              <span className="topbar-divider">
                <img src={assets.dashboard.imgVector6098} alt="" />
              </span>
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" className="topbar-user" />}
                  aria-label="账号 13012345678，租户超管"
                >
                  <UserAvatar />
                  <div>
                    <div>13012345678</div>
                    <small>租户超管</small>
                  </div>
                </TooltipTrigger>
                <TooltipContent side="bottom" align="end">
                  当前账号：13012345678 · 租户超管
                </TooltipContent>
              </Tooltip>
            </div>
          </header>
          <main ref={contentRef} className="page-content" aria-label="页面内容">
            {children}
          </main>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  )
}
