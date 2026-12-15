import {
  useState,
  useRef,
  type CSSProperties,
  type ReactNode,
  type ReactElement,
  type MouseEvent,
} from "react"
import { assets } from "@/data/assets"
import { prototypeVersionLabels } from "@/components/VersionSelect"
import { v2Assets as a } from "@/data/v2-assets"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import {
  Sidebar,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { UserAvatar } from "@/components/shared"
import { PageScrollArea } from "@/components/PageScrollArea"
import { Glyph, IconAction } from "./V2Shared"

type V2Page = "dashboard" | "chat"
type MainNavigationItem = { id?: string; label: string; icon: string; activeIcon?: string; page?: V2Page }
export type V2Navigation = {
  items: readonly MainNavigationItem[]
  active: string
  onSelect: (id: string) => void
  secondary?: {
    title: string
    items: readonly (readonly [string, string | ReactNode])[]
    selected: string
    onSelect: (label: string) => void
    showFirstTask?: boolean
  }
  className?: string
  footer?: ReactNode
  decoration?: ReactNode
  header?: ReactNode
  overlayScroll?: boolean
}
const mainMenu: readonly MainNavigationItem[] = [
  {
    label: "工作台",
    icon: a.sidebar.imgHugeiconsStrokeRoundedInterfaceHome03,
    page: "dashboard",
  },
  {
    label: "芊芊AI",
    icon: a.sidebar.imgHugeiconsStrokeRoundedDevelopmentRobotic,
    page: "chat",
  },
  {
    label: "社媒工作台",
    icon: a.sidebar.imgHugeiconsStrokeRoundedHealthTabletSmartphone,
  },
  {
    label: "内容素材",
    icon: a.sidebar.imgHugeiconsStrokeRoundedFilesFolderLibrary,
  },
  {
    label: "智能获客",
    icon: a.sidebar.imgHugeiconsStrokeRoundedBusinessTarget02,
  },
  {
    label: "客户经营",
    icon: a.sidebar.imgHugeiconsStrokeRoundedPeopleUserGroup03,
  },
  {
    label: "套餐中心",
    icon: a.sidebar.imgHugeiconsStrokeRoundedShoppingShoppingBasketAdd03,
  },
] as const
const agentMenu = [
  ["新聊天", a.chat.imgHugeiconsStrokeRoundedDevelopmentAiChat02],
  ["定时任务", a.chat.imgHugeiconsStrokeRoundedTimeDateTime],
  ["任务与目标", a.chat.imgHugeiconsStrokeRoundedFilesTaskDone02],
  ["专家", a.chat.imgHugeiconsStrokeRoundedPeopleUserStar01],
  ["工作日志", a.chat.imgHugeiconsStrokeRoundedFilesNotebook01],
  ["插件中心", a.chat.imgHugeiconsStrokeRoundedDevelopmentPuzzle],
  ["产物", a.chat.imgHugeiconsStrokeRoundedDevelopmentPackage01],
  ["记忆", a.chat.imgHugeiconsStrokeRoundedEducationBrain01],
] as const

function NavigationHint({ label, show, keepTrigger = false, children }: {
  label: string
  show: boolean
  keepTrigger?: boolean
  children: ReactElement
}) {
  if (!show && !keepTrigger) return children
  return (
    <Tooltip
      disabled={!show}
      disableHoverablePopup
      onOpenChange={(open, details) => {
        if (open && details.reason !== "trigger-hover") details.cancel()
      }}
    >
      <TooltipTrigger render={children} />
      {show && <TooltipContent side="right">{label}</TooltipContent>}
    </Tooltip>
  )
}

function NavigationToggle() {
  const { open, toggleSidebar } = useSidebar()
  return (
    <NavigationHint label={open ? "收起导航栏" : "展开导航栏"} show>
      <Button
        variant="ghost"
        size="icon"
        aria-label={open ? "收起导航栏" : "展开导航栏"}
        onClick={toggleSidebar}
      >
        <Glyph src={a.classicNavigation.toggle} />
      </Button>
    </NavigationHint>
  )
}

export function V2Shell({
  version,
  page,
  onNavigate,
  onNewChat,
  versionControl,
  navigation,
  children,
}: {
  version: "2" | "3" | "4"
  page: V2Page
  onNavigate: (page: V2Page) => void
  onNewChat: () => void
  versionControl: ReactNode
  navigation?: V2Navigation
  children: ReactNode
}) {
  const classic = version === "2"
  const compact = version === "4"
  const [navigationOpen, setNavigationOpen] = useState(true)
  const [primaryHovered, setPrimaryHovered] = useState(false)
  const hoverGuard = useRef({ locked: false, closing: false })
  const isChat = navigation ? !!navigation.secondary : page === "chat"
  const primaryOpen = compact ? false : classic ? navigationOpen : !isChat || primaryHovered
  const rail = !primaryOpen
  function closePrimaryForNavigation(secondary: boolean) {
    hoverGuard.current = {
      locked: secondary,
      closing: secondary && primaryOpen && !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    }
    setPrimaryHovered(false)
  }
  function follow(event: MouseEvent<HTMLElement>, target: V2Page) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    event.preventDefault()
    closePrimaryForNavigation(target === "chat")
    onNavigate(target)
  }
  return (
    <TooltipProvider>
      <SidebarProvider
        open={primaryOpen}
        onOpenChange={classic ? setNavigationOpen : undefined}
        className={`v2-shell ${navigation?.className ?? ""} ${compact ? "v2-shell--compact" : ""} ${classic ? "v2-shell--classic" : ""} ${classic && !navigationOpen ? "v2-shell--navigation-hidden" : ""}`}
        style={
          {
            "--sidebar-width": classic ? "240px" : "280px",
            "--sidebar-width-icon": "60px",
          } as CSSProperties
        }
      >
        <div className={`v2-sidebar-space ${isChat ? "v2-sidebar-space--agent" : ""}`}>
          <Sidebar
            collapsible="none"
            onMouseLeave={() => {
              setPrimaryHovered(false)
              if (!hoverGuard.current.closing) hoverGuard.current.locked = false
            }}
            onTransitionEnd={(event) => {
              if (event.target !== event.currentTarget || event.propertyName !== "width") return
              if (rail) {
                hoverGuard.current.closing = false
                if (!event.currentTarget.querySelector(".v2-menu-button:hover")) hoverGuard.current.locked = false
              }
            }}
            onKeyDown={(event) => {
              if (event.key === "Escape") setPrimaryHovered(false)
            }}
            aria-hidden={classic && isChat}
            inert={classic && isChat}
            className={`v2-primary-sidebar ${rail ? "v2-primary-sidebar--rail" : ""}`}
          >
            <div className="v2-brand-row">
              <div className="v2-brand">
                <span className="brand-symbol">
                  <img src={assets.dashboard.imgImage174} alt="" />
                </span>
                <img
                    src={a.sidebar.img}
                    width={72}
                    height={24}
                    alt="芊芊 AI"
                    className="v2-brand-wordmark"
                  />
              </div>
            </div>
            <nav aria-label={navigation ? "最终版本主导航" : `${prototypeVersionLabels[version]}主导航`} className="v2-main-nav">
              <SidebarMenu className="gap-1">
                {(navigation?.items ?? mainMenu).map((item, index) => {
                  const target = "page" in item ? item.page : undefined
                  const selected = navigation ? navigation.active === item.id : target === page
                  const label = compact
                    ? (isChat
                      ? ["工作台", "芊芊AI", "社媒", "素材", "获客", "经营", "套餐"]
                      : ["工作台", "芊芊AI", "社媒运营", "内容素材", "智能获客", "客户经营", "套餐中心"])[index]
                    : item.label
                  const icon = selected && item.activeIcon ? item.activeIcon : item.icon
                  const button = (
                    <SidebarMenuButton
                      className="v2-menu-button"
                      isActive={selected}
                      aria-label={label}
                      render={
                        target ? (
                          <a
                            href={`${import.meta.env.BASE_URL}${target === "dashboard" ? "" : "chat"}?version=${version}`}
                          />
                        ) : undefined
                      }
                      onClick={navigation ? () => {
                        closePrimaryForNavigation(item.id !== "home")
                        navigation.onSelect(item.id!)
                      } : target ? (event) => follow(event, target) : undefined}
                      onMouseEnter={() => {
                        if (version === "3" && isChat && rail && !hoverGuard.current.locked) {
                          setPrimaryHovered(true)
                        }
                      }}
                      onMouseLeave={() => {
                        if (!hoverGuard.current.closing) hoverGuard.current.locked = false
                      }}
                      aria-current={selected ? "page" : undefined}
                    >
                      <Glyph src={icon} />
                      <span className="v2-main-menu-label">{label}</span>
                    </SidebarMenuButton>
                  )
                  return (
                    <SidebarMenuItem key={item.label}>
                      <NavigationHint label={label} show={!compact && rail && !isChat} keepTrigger={classic}>
                        {button}
                      </NavigationHint>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </nav>
            {navigation?.footer}
          </Sidebar>
          <aside
            className="v2-agent-sidebar"
            aria-label="agent 导航"
            aria-hidden={!isChat}
            inert={!isChat || (!classic && primaryOpen)}
          >
              <div className="v2-agent-heading">
                {classic ? (
                  <NavigationHint label="返回工作台" show={rail && isChat} keepTrigger>
                  <SidebarMenuButton
                    className="v2-agent-title"
                    aria-label="返回工作台"
                    render={<a href={`${import.meta.env.BASE_URL}?version=2`} />}
                    onClick={(event) => follow(event, "dashboard")}
                  >
                    <Glyph src={a.classicNavigation.back} />
                    <span>芊芊AI</span>
                  </SidebarMenuButton>
                  </NavigationHint>
                ) : (
                  <h2 className="v2-agent-title">{navigation?.secondary?.title ?? "芊芊AI"}</h2>
                )}
              </div>
              <SidebarMenu className="v2-agent-menu">
                {(navigation?.secondary?.items ?? agentMenu).map(([label, icon], index) => (
                  <SidebarMenuItem key={label}>
                    <NavigationHint label={label} show={classic && rail && isChat} keepTrigger={classic}>
                    <SidebarMenuButton
                      className="v2-menu-button"
                      isActive={navigation?.secondary ? navigation.secondary.selected === label : index === 0}
                      aria-label={label}
                      onClick={navigation?.secondary ? () => navigation.secondary!.onSelect(label) : index === 0 ? onNewChat : undefined}
                    >
                      {typeof icon === "string" ? <Glyph src={icon} /> : icon}
                      <span>{label}</span>
                      {label === "插件中心" && (
                        <Glyph
                          src={
                            a.chat.imgHugeiconsStrokeRoundedArrowsArrowRight01
                          }
                        />
                      )}
                    </SidebarMenuButton>
                    </NavigationHint>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
              {classic ? (
                <div className="v2-agent-divider">
                  <Separator />
                </div>
              ) : (
                <img
                  className="v2-agent-divider"
                  src={a.chat.imgScrollButton}
                  alt=""
                  width={196}
                  height={16}
                />
              )}
              {(!navigation?.secondary || navigation.secondary.showFirstTask) && <SidebarMenu className="v2-agent-menu">
                <SidebarMenuItem>
                  <NavigationHint label="开始你的第一个任务" show={classic && rail && isChat} keepTrigger={classic}>
                  <SidebarMenuButton
                    aria-label="开始你的第一个任务"
                    className="v2-menu-button text-muted-foreground"
                    onClick={onNewChat}
                  >
                    <Glyph
                      src={a.chat.imgHugeiconsStrokeRoundedSystemPlusSign}
                    />
                    <span>开始你的第一个任务</span>
                  </SidebarMenuButton>
                  </NavigationHint>
                </SidebarMenuItem>
              </SidebarMenu>}
          </aside>
        </div>
        <div className="v2-main">
          {navigation?.decoration}
          <header className="v2-topbar">
            {navigation?.header ?? <>
            {classic && <NavigationToggle />}
            <div className="v2-header-actions">
              {versionControl}
              <Tooltip>
                <TooltipTrigger
                  render={<Button variant="ghost" className="gap-1 px-2.5" />}
                  aria-label="AI 积分 21153"
                >
                  <Glyph
                    src={a.header.imgHugeiconsStrokeRoundedDevelopmentSparkle}
                  />
                  <span>21153</span>
                </TooltipTrigger>
                <TooltipContent>AI 积分：21153</TooltipContent>
              </Tooltip>
              <IconAction
                label="通知"
                src={a.header.imgHugeiconsStrokeRoundedCommunicationBell}
              />
              <IconAction
                label="帮助中心"
                src={a.header.imgHugeiconsStrokeRoundedDesignCircleQuestionMark}
              />
              <img
                className="v2-account-separator"
                src={a.header.imgVector6098}
                alt=""
                width={1}
                height={17}
              />
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Button variant="ghost" className="v2-account-button" />
                  }
                  aria-label="账号 13012345678"
                >
                  <UserAvatar />
                  <span>
                    <span>13012345678</span>
                    <small>租户超管</small>
                  </span>
                </TooltipTrigger>
                <TooltipContent>
                  当前账号：13012345678 · 租户超管
                </TooltipContent>
              </Tooltip>
            </div>
            </>}
          </header>
          <PageScrollArea as="main" overlay={navigation?.overlayScroll}
            className={`v2-page-content ${page === "chat" ? "v2-page-content--chat" : ""}`}
            key={page}
            onMount={navigation?.decoration ? (node) => {
              node?.closest<HTMLElement>(".v2-main")?.style.setProperty("--page-scroll-top", `${node.scrollTop}px`)
            } : undefined}
            onScroll={navigation?.decoration ? (event) => {
              event.currentTarget.closest<HTMLElement>(".v2-main")?.style.setProperty("--page-scroll-top", `${event.currentTarget.scrollTop}px`)
            } : undefined}
          >
            {children}
          </PageScrollArea>
        </div>
      </SidebarProvider>
    </TooltipProvider>
  )
}
