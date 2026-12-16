import {
  UserSettings01Icon, Upload01Icon, Calendar03Icon, Comment01Icon, Analytics01Icon,
  Folder01Icon, Image01Icon, Video01Icon, File01Icon, Tag01Icon, Analytics02Icon,
  Search01Icon, Target02Icon, Message01Icon, Task01Icon, Contact01Icon, Building03Icon,
  UserGroup03Icon, Analytics03Icon, ShoppingBag02Icon, Chart01Icon, Invoice01Icon, CreditCardIcon,
} from "@hugeicons/core-free-icons"
import { finalAssets as f } from "./final-assets"

export const finalNavigation = [
  { id: "home", label: "工作台", icon: f.imgHugeiconsStrokeRoundedInterfaceHome4, activeIcon: f.imgHugeiconsStrokeRoundedInterfaceHome08, items: [] },
  { id: "ai", label: "芊芊AI", icon: f.imgHugeiconsStrokeRoundedDevelopmentRobotic1, activeIcon: f.imgHugeiconsStrokeRoundedDevelopmentRobotic, items: ["新聊天", "定时任务", "任务与目标", "专家", "工作日志", "插件中心", "产物", "记忆"] },
  { id: "social", label: "社媒工作台", icon: f.imgHugeiconsStrokeRoundedDevelopmentAiPhone2, activeIcon: f.imgHugeiconsStrokeRoundedDevelopmentAiPhone01, items: ["账号管理", "内容发布", "发布计划", "互动管理", "数据分析"] },
  { id: "content", label: "内容素材", icon: f.imgHugeiconsStrokeRoundedFilesFolderLibrary1, activeIcon: f.imgHugeiconsStrokeRoundedFilesFolderLibrary, items: ["全部素材", "图片素材", "视频素材", "文案素材", "素材标签"] },
  { id: "leads", label: "智能获客", icon: f.imgHugeiconsStrokeRoundedBusinessTarget3, activeIcon: f.imgHugeiconsStrokeRoundedBusinessTarget02, items: ["获客概览", "买家发现", "线索列表", "询盘管理", "获客任务"] },
  { id: "customers", label: "客户经营", icon: f.imgHugeiconsStrokeRoundedPeopleUserGroup4, activeIcon: f.imgHugeiconsStrokeRoundedPeopleUserGroup03, items: ["客户列表", "商机管理", "跟进记录", "客户分组", "经营分析"] },
  { id: "plans", label: "套餐中心", icon: f.imgHugeiconsStrokeRoundedShoppingShoppingBag3, activeIcon: f.imgHugeiconsStrokeRoundedShoppingShoppingBag02, items: ["我的套餐", "套餐详情", "用量明细", "订单记录", "续费管理"] },
] as const


export const finalSecondaryIcons = {
  "账号管理": UserSettings01Icon, "内容发布": Upload01Icon, "发布计划": Calendar03Icon,
  "互动管理": Comment01Icon, "数据分析": Analytics01Icon, "全部素材": Folder01Icon,
  "图片素材": Image01Icon, "视频素材": Video01Icon, "文案素材": File01Icon, "素材标签": Tag01Icon,
  "获客概览": Analytics02Icon, "买家发现": Search01Icon, "线索列表": Target02Icon,
  "询盘管理": Message01Icon, "获客任务": Task01Icon, "客户列表": Contact01Icon,
  "商机管理": Building03Icon, "跟进记录": File01Icon, "客户分组": UserGroup03Icon,
  "经营分析": Analytics03Icon, "我的套餐": ShoppingBag02Icon, "套餐详情": File01Icon,
  "用量明细": Chart01Icon, "订单记录": Invoice01Icon, "续费管理": CreditCardIcon,
} as const

export type FinalModule = (typeof finalNavigation)[number]["id"]

export const finalMetrics = [
  { name: "新增线索", value: 8, unit: "条", difference: 2, previous: 6, down: false },
  { name: "新增客户", value: 2, unit: "家", difference: 1, previous: 1, down: false },
  { name: "新增商机", value: 3, unit: "个", difference: 8, previous: 11, down: true },
  { name: "新增询盘", value: 5, unit: "条", difference: 1, previous: 4, down: false },
] as const

export const finalChannels = [
  { name: "TikTok", posts: 14, interactions: 295, inquiries: 2, change: "上周同期 2", rate: "1.4", leads: 1, conversion: "50%", tone: "neutral" },
  { name: "Instagram", posts: 14, interactions: 270, inquiries: 3, change: "上周同期 1", rate: "2.1", leads: 1, conversion: "33%", tone: "up" },
  { name: "Facebook", posts: 13, interactions: 212, inquiries: 2, change: "上周同期 2", rate: "0.8", leads: 0, conversion: "0%", tone: "neutral" },
  { name: "LinkedIn", posts: 7, interactions: 168, inquiries: 2, change: "上周同期 8", rate: "1.4", leads: 0, conversion: "0%", tone: "down" },
] as const

export const finalConclusions = [
  { observation: "TikTok 发布 54 条、带来询盘 7 条，每 10 条作品 1.3 条询盘，是全部渠道平均（0.8）的 1.6 倍。", conclusion: "TikTok 是目前最出询盘的渠道，值得多发。" },
  { observation: "「中东市场」账号发布 36 条（占 18%），带来询盘 5 条，每 10 条作品 1.4 条，各标签最高。", conclusion: "多用「中东市场」账号发布。" },
  { observation: "上周询盘 7 条，前 3 周平均每周 2.7 条；变化最大的是 Instagram，上周 3 条，前 3 周平均 1 条。", conclusion: "询盘在上升，主要来自 Instagram，下周保持 Instagram 的发布。" },
  { observation: "Facebook 发布 49 条，占全部发布的 25%，询盘只有 1 条，占全部询盘的 7%。", conclusion: "Facebook 投入产出最低，可以减量，把发布挪给 TikTok。" },
  { observation: "评论里的询盘 9 条（另有私信询盘 6 条，对应不到作品）；带来询盘最多的作品是 @hengrui.gulf.tk（TikTok · 中东市场）发的《工厂实拍：一条产线一天下线 200 台水泵》，2 条；按素材标签看，用「工厂实拍」素材的 3 条作品带来 4 条，各素材标签最多。", conclusion: "「工厂实拍」类内容最出询盘，下周多用这类素材做内容，优先在 @hengrui.gulf.tk 发布。" },
] as const
