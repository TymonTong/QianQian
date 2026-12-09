import directorPoster from "@/assets/director-poster.webp?inline"
import socialPoster from "@/assets/social-poster.webp?inline"

export const experts = [
  {
    id: "market",
    role: "海外市场总监",
    image: `${import.meta.env.BASE_URL}assets/75b73.png`,
    tint: "#daffe8",
    imageWidth: 158,
    imageHeight: 89,
    imageOffset: 0,
  },
  {
    id: "content",
    role: "内容策划专家",
    image: `${import.meta.env.BASE_URL}assets/c1da2.png`,
    tint: "#e2daff",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: -0.333,
  },
  {
    id: "social",
    role: "社媒运营专家",
    image: `${import.meta.env.BASE_URL}assets/43980.png`,
    tint: "#ffdecc",
    imageWidth: 149,
    imageHeight: 112,
    imageOffset: 0.5,
  },
  {
    id: "resources",
    role: "全球资源管理专家",
    image: `${import.meta.env.BASE_URL}assets/0b585.png`,
    tint: "#ccf6ff",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: -0.333,
  },
  {
    id: "data",
    role: "数据分析师",
    image: `${import.meta.env.BASE_URL}assets/178d5.png`,
    tint: "#e9e9f5",
    imageWidth: 149.333,
    imageHeight: 112,
    imageOffset: 0.667,
  },
  ...(
    [
      {
        id: "business",
        role: "海外商务代表",
        image: `${import.meta.env.BASE_URL}assets/b60aa.png`,
        tint: "#e1f7f1",
      },
      {
        id: "legal",
        role: "法务专家",
        image: `${import.meta.env.BASE_URL}assets/e4224.png`,
        tint: "#eee6f7",
      },
      {
        id: "customer",
        role: "客服专员",
        image: `${import.meta.env.BASE_URL}assets/2a9a3.png`,
        tint: "#e5f1ff",
      },
      {
        id: "product",
        role: "产品专家",
        image: `${import.meta.env.BASE_URL}assets/b8497.png`,
        tint: "#e6f1ff",
      },
      {
        id: "after-sales",
        role: "售后服务专家",
        image: `${import.meta.env.BASE_URL}assets/8bffc.png`,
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
  market: `${import.meta.env.BASE_URL}assets/director-optimized.webp`,
  social: `${import.meta.env.BASE_URL}assets/social-optimized.webp`,
}

export const expertPosters: Partial<Record<ExpertId, string>> = {
  market: directorPoster,
  social: socialPoster,
}

export const expertVideoOrigins: Partial<Record<ExpertId, string>> = {
  market: `${import.meta.env.BASE_URL}assets/director.webm`,
  social: `${import.meta.env.BASE_URL}assets/social.webm`,
}

const videoBase = import.meta.env.VITE_ASSET_REVISION
  ? `https://cdn.jsdelivr.net/gh/TymonTong/QianQian@${import.meta.env.VITE_ASSET_REVISION}/public/assets/`
  : `${import.meta.env.BASE_URL}assets/`

export const expertVideos: Partial<Record<ExpertId, string>> = {
  market: `${videoBase}director.webm`,
  social: `${videoBase}social.webm`,
}

export const expertDirectory = (
  [
    {
      id: "market",
      avatar: `${import.meta.env.BASE_URL}assets/69087.png`,
      description: "分析海外市场与竞争格局，制定市场进入策略和业务增长计划。",
    },
    {
      id: "business",
      avatar: `${import.meta.env.BASE_URL}assets/b60aa.png`,
      description:
        "开发海外客户，协助商务沟通、报价谈判与合作跟进，推动订单成交。",
    },
    {
      id: "legal",
      avatar: `${import.meta.env.BASE_URL}assets/e4224.png`,
      description:
        "协助审查合同条款、识别跨境交易风险，提供合规建议与纠纷处理思路。",
    },
    {
      id: "customer",
      avatar: `${import.meta.env.BASE_URL}assets/2a9a3.png`,
      description: "解答产品与订单咨询，及时响应客户需求，提供多语言沟通支持。",
    },
    {
      id: "product",
      avatar: `${import.meta.env.BASE_URL}assets/b8497.png`,
      description:
        "解读产品性能、技术参数与应用场景，提供选型建议和专业使用指导。",
    },
    {
      id: "social",
      avatar: `${import.meta.env.BASE_URL}assets/0c386.png`,
      description:
        "制定海外社媒运营计划，优化账号内容与互动，提升品牌曝光和客户线索获取。",
    },
    {
      id: "content",
      avatar: `${import.meta.env.BASE_URL}assets/0f586.png`,
      description:
        "提炼品牌与产品卖点，策划传播主题，创作营销文案、视频脚本及推广内容。",
    },
    {
      id: "data",
      avatar: `${import.meta.env.BASE_URL}assets/50407.png`,
      description:
        "整合业务与营销数据，分析关键指标和变化趋势，为运营决策提供依据。",
    },
    {
      id: "resources",
      avatar: `${import.meta.env.BASE_URL}assets/388f9.png`,
      description:
        "整合全球供应商、渠道与合作伙伴资源，协助资源筛选、对接及协同管理。",
    },
    {
      id: "after-sales",
      avatar: `${import.meta.env.BASE_URL}assets/8bffc.png`,
      description:
        "协助排查使用问题、处理售后诉求，跟进解决进度并推动产品与服务改进。",
    },
  ] as const
).map((entry) => ({
  ...experts.find((expert) => expert.id === entry.id)!,
  ...entry,
}))
