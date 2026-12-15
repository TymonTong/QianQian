import contentPoster from "@/assets/content-poster.webp?inline"
import directorPoster from "@/assets/director-poster.webp?inline"
import socialPoster from "@/assets/social-poster.webp?inline"

const portraitImages = import.meta.glob<string>("../assets/experts/*.webp", {
  eager: true,
  query: "?inline",
  import: "default",
})
const avatarImages = import.meta.glob<string>("../assets/avatars/*.webp", {
  eager: true,
  query: "?inline",
  import: "default",
})
const portrait = (name: string) =>
  portraitImages[`../assets/experts/${name}.webp`]
const avatar = (name: string) => avatarImages[`../assets/avatars/${name}.webp`]

export const experts = [
  {
    id: "market",
    name: "芊芊",
    role: "团队总监",
    image: portrait("75b73"),
    tint: "#daffe8",
    imageWidth: 158,
    imageHeight: 89,
    imageOffset: 0,
  },
  {
    id: "content",
    name: "小林",
    role: "AIGC内容运营",
    image: portrait("c1da2"),
    tint: "#e2daff",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: -0.333,
  },
  {
    id: "social",
    name: "Aina",
    role: "社媒运营",
    image: portrait("43980"),
    tint: "#ffdecc",
    imageWidth: 149,
    imageHeight: 112,
    imageOffset: 0.5,
  },
  {
    id: "resources",
    name: "Ryan",
    role: "全球资源管理专家",
    image: portrait("0b585"),
    tint: "#ccf6ff",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: -0.333,
  },
  {
    id: "data",
    name: "Siti",
    role: "市场研究",
    image: portrait("178d5"),
    tint: "#e9e9f5",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: 0.667,
  },
  ...(
    [
      {
        id: "business",
        name: "Daniel",
        role: "客户开发",
        image: portrait("b60aa"),
        tint: "#e1f7f1",
      },
      {
        id: "legal",
        name: "Sofia",
        role: "法务专家",
        image: portrait("e4224"),
        tint: "#eee6f7",
      },
      {
        id: "customer",
        name: "Arif",
        role: "询盘接待",
        image: portrait("0b585"),
        tint: "#e5f1ff",
      },
      {
        id: "product",
        name: "Ethan",
        role: "产品专家",
        image: portrait("b8497"),
        tint: "#e6f1ff",
      },
      {
        id: "after-sales",
        name: "Leo",
        role: "售后服务专家",
        image: portrait("8bffc"),
        tint: "#fff0df",
      },
    ] as const
  ).map((expert) => ({
    ...expert,
    imageWidth: 90,
    imageHeight: 90,
    imageOffset: 0,
  })),
] as const

export type Expert = (typeof experts)[number]
export type ExpertId = Expert["id"]

export const expertAnimations: Partial<Record<ExpertId, string>> = {
  content: `${import.meta.env.BASE_URL}assets/content-optimized.webp`,
  market: `${import.meta.env.BASE_URL}assets/director-optimized.webp`,
  social: `${import.meta.env.BASE_URL}assets/social-optimized.webp`,
}

export const expertPosters: Partial<Record<ExpertId, string>> = {
  content: contentPoster,
  market: directorPoster,
  social: socialPoster,
}

export const expertVideoOrigins: Partial<Record<ExpertId, string>> = {
  content: `${import.meta.env.BASE_URL}assets/content.webm`,
  market: `${import.meta.env.BASE_URL}assets/director.webm`,
  social: `${import.meta.env.BASE_URL}assets/social.webm`,
}

const videoBase = import.meta.env.VITE_ASSET_REVISION
  ? `https://cdn.jsdelivr.net/gh/TymonTong/QianQian@${import.meta.env.VITE_ASSET_REVISION}/public/assets/`
  : `${import.meta.env.BASE_URL}assets/`

export const expertVideos: Partial<Record<ExpertId, string>> = {
  content: `${videoBase}content.webm`,
  market: `${videoBase}director.webm`,
  social: `${videoBase}social.webm`,
}

export const expertDirectory = (
  [
    {
      id: "market",
      avatar: avatar("69087"),
      description: "统筹团队工作，分配角色任务，协调业务推进并跟踪目标完成情况。",
    },
    {
      id: "business",
      avatar: avatar("b60aa"),
      description:
        "开发海外客户，协助商务沟通、报价谈判与合作跟进，推动订单成交。",
    },
    {
      id: "legal",
      avatar: avatar("e4224"),
      description:
        "协助审查合同条款、识别跨境交易风险，提供合规建议与纠纷处理思路。",
    },
    {
      id: "customer",
      avatar: avatar("388f9"),
      description: "解答产品与订单咨询，及时响应客户需求，提供多语言沟通支持。",
    },
    {
      id: "product",
      avatar: avatar("b8497"),
      description:
        "解读产品性能、技术参数与应用场景，提供选型建议和专业使用指导。",
    },
    {
      id: "social",
      avatar: avatar("0c386"),
      description:
        "制定海外社媒运营计划，优化账号内容与互动，提升品牌曝光和客户线索获取。",
    },
    {
      id: "content",
      avatar: avatar("0f586"),
      description:
        "提炼品牌与产品卖点，策划传播主题，创作营销文案、视频脚本及推广内容。",
    },
    {
      id: "data",
      avatar: avatar("50407"),
      description:
        "研究目标市场、行业趋势与竞争格局，为市场进入和业务决策提供依据。",
    },
    {
      id: "resources",
      avatar: avatar("388f9"),
      description:
        "整合全球供应商、渠道与合作伙伴资源，协助资源筛选、对接及协同管理。",
    },
    {
      id: "after-sales",
      avatar: avatar("8bffc"),
      description:
        "协助排查使用问题、处理售后诉求，跟进解决进度并推动产品与服务改进。",
    },
  ] as const
).map((entry) => ({
  ...experts.find((expert) => expert.id === entry.id)!,
  ...entry,
}))

export function getExpert(id: ExpertId) {
  return experts.find((expert) => expert.id === id)!
}

export function expertLabel(id: ExpertId) {
  const expert = getExpert(id)
  return `${expert.name}·${expert.role}`
}

export const expertGreetings: Partial<Record<ExpertId, string>> = {
  market: "老板，今天要完成什么工作？",
  content: "今天想创作什么内容？我来帮你实现。",
  social: "今天的社媒运营，想从哪里开始？",
}
