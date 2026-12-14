# 芊芊 AI · 原型 V1

可继续开发的 React 前端工程，包含工作台、AI 对话和 AI 对话2三个页面，按 1920px 桌面画布实现。当前使用本地展示数据，尚未接入业务接口，不包含移动端适配。

## 启动

建议 Node.js 22 LTS，最低 20.19。首次安装后可双击「启动预览.cmd」，或执行：

```sh
npm ci
npm run dev
```

- 工作台：http://127.0.0.1:5188/
- AI 对话：http://127.0.0.1:5188/chat
- AI 对话2：http://127.0.0.1:5188/chat2
- `npm run build`：类型检查并生成 dist 生产文件。
- `npm run lint`：检查代码。
- `npm run preview`：在 5189 端口预览已构建文件。

AI 对话2复用 ChatPage、角色选择弹窗和提示词操作，人物区域使用 PortraitExpertWelcome。默认人物和问候语直接展示，仅提示词保留加载占位。人物区域为160×120px，距背景左侧40px、底部贴齐输入框上沿，优先使用透明动画 director.webm，兼容后备为 director-optimized.webp：由用户提供的透明 WebP 压缩生成，循环次数为1，使用海外总监4_1_去背景_320x240_24fps.webp，保留原有320×240画布、79帧及约3.29秒时长，播放后停在末帧。每次进入页面或确认选人时重新播放一轮；社媒运营专家优先使用 social.webm，兼容后备为 social-optimized.webp（来源：社媒运营3_1_去背景_320x240_24fps.webp，67帧，约2.79秒），对应浅粉色静态背景和专属问候语；海外市场总监使用浅绿色背景。其他角色暂沿用总监演示人物，角色名称正常切换。

## 版本1、2、3（本地）

右上角使用官方 Select 切换四个版本，初始优化版页面保留。版本1、2、3共用 `src/components/v2` 中的工作台、对话页、输入框和数据组件，只区分导航方式。

- 版本1工作台：`http://127.0.0.1:5188/?version=2`
- 版本1 Agent：`http://127.0.0.1:5188/chat?version=2`
- 版本2工作台：`http://127.0.0.1:5188/?version=3`
- 版本2 Agent：`http://127.0.0.1:5188/chat?version=3`
- 版本3工作台：`http://127.0.0.1:5188/?version=4`
- 版本3 Agent：`http://127.0.0.1:5188/chat?version=4`

版本1展开时使用 240px 导航、折叠时使用 60px 图标栏，一级、二级切换距离随实际宽度变化；二级顶部不显示 Logo，通过带箭头的“芊芊AI”返回工作台。右侧顶部栏左端的按钮通过官方 Sidebar 状态控制展开、收起；收起后保留 60px 图标导航，一级展示 Logo 和菜单图标，二级展示返回箭头和功能图标，悬停时使用官方 Tooltip 显示名称。版本2保留 280px 固定占位，仅悬停一级菜单按钮时展开并覆盖原位不动的二级，Logo、空白和按钮间隙不触发展开；点击进入二级后先收起一级，鼠标移出再进入才重新展开。两版导航位移均采用 700ms 缓动，并尊重系统减少动态效果设置。版本1的面板和按钮跟随同一个外框宽度变化：收起前先用 120ms 淡出文字，展开到足够宽后再淡入；二级导航的返回标题、菜单和底部入口保持展开时的纵向位置与间距不变，隐藏面板始终留在可见区域之外。

版本3按工作台 `6198:10888`、Agent `6198:11455` 实现固定 60px 浅色一级导航，菜单为上图标、下名称；工作台展示完整名称，Agent 展示社媒、素材、获客、经营、套餐等短名称。Agent 二级导航在旁边占 220px，一级不随悬停展开。右侧继续使用版本1、2相同的工作台和对话组件，图标复用设计稿完全相同的已有本地素材。

版本1、2、3工作台输入框上方共用海外市场总监单次播放动图。每次进入或再次点击工作台会重播一轮，播放结束停留末帧，人物位置和尺寸保持不变；复用已有透明 WebM、WebP 后备和内联首帧，动画资源在页面间共享缓存。

布局样式位于 `src/styles/v2.css`，素材位于 `public/assets/v2`。导航、输入框、下拉选择、日期选择、参数选择、折叠说明和提示均复用官方 shadcn 组件。工作台日期筛选、图表、提示词填入与发送，以及对话中的生图参数选择和确认可操作；数据和生成结果仍为前端演示，尚未接入接口。

版本1、2、3的入口和二级标题统一使用“芊芊AI”。版本1二级菜单通过 `--sidebar-accent: var(--sidebar)` 使用官方 SidebarMenuButton 的 hover 状态，与默认侧栏底色区分。

显示名称依次为初始优化版、版本1、版本2、版本3；URL 的内部版本值仍为 1、2、3、4，保留原有分享链接。

## 在线预览与部署

公开预览：https://tymontong.github.io/QianQian/

推送到 `main` 后，`.github/workflows/deploy-pages.yml` 自动构建并发布到 GitHub Pages。部署时使用 `VITE_BASE_PATH=/QianQian/`；本地开发默认使用根路径。工作台、`chat/`、`chat2/` 均生成入口文件，支持直接访问和刷新。

## 工程基础

React + TypeScript + Vite + Tailwind CSS 4。通过 shadcn 官方 CLI 初始化，使用 **Base UI / Nova / Neutral**；Figma 的 **qianqian** 主题集中定义在 `src/styles/qianqian.css`。

本次初始化和组件安装命令：

```sh
npx shadcn@4.24.1 init --template vite --base base --preset nova --name qianqian-official --no-monorepo --no-rtl --no-pointer --yes
npx shadcn@4.24.1 add tabs card input-group badge avatar toggle-group --yes
npx shadcn@4.24.1 add hover-card --yes
npx shadcn@4.24.1 add dialog --yes
npx shadcn@4.24.1 add sidebar --yes
npx shadcn@4.24.1 add calendar popover chart --yes
npx shadcn@4.24.1 add radio-group field item --yes
```

Button 由初始化流程添加。Input、Textarea 和 Toggle 随依赖组件一起安装。`components.json` 保留 Nova、Neutral 配置，图标使用设计稿导出的 Hugeicons SVG。官方组件源码保留在 `src/components/ui`，没有添加自定义鼠标或键盘焦点补丁。专家 Tabs 的业务调用仅设置文案和列表背景 `bg-border`。

官方说明：[安装](https://ui.shadcn.com/docs/installation)、[CLI](https://ui.shadcn.com/docs/cli)、[Tabs](https://ui.shadcn.com/docs/components/tabs)。

## 开发接入

| 位置 | 用途 |
| --- | --- |
| `src/App.tsx` | 页面切换和 History 路由 |
| `src/pages/DashboardPage.tsx` | 工作台页面 |
| `src/components/DashboardSkeleton.tsx` | 使用官方 Skeleton 的工作台加载骨架，沿用页面区域尺寸 |
| `src/components/ChatSkeleton.tsx` | AI 对话的人物卡片、身份、分类及提示词骨架 |
| `src/pages/ChatPage.tsx` | AI 对话页面 |
| `src/components/ExpertSwitcher.tsx` | 专家卡片展开、选择、收起及更多角色弹窗 |
| `src/data/experts.ts` | 五个专家角色、人物素材及裁切参数 |
| `src/data/chat-prompts.ts` | 日常办公、市场调研、寻找客户三类提示词，每类四项 |
| `src/data/dashboard-mock.ts` | 稳定的日内模拟采样、周/月/自定义日期、业务汇总与实时图表数据 |
| `src/components/DateRangeFilter.tsx` | 时间筛选及需确认的日期草稿；业务总览和图表分别使用 |
| `src/components/DateRangeCalendar.tsx` | 随页面模块加载的官方双月历范围选择，首次打开不展示尺寸不同的占位框 |
| `src/components/DashboardTrendChart.tsx` | 按需加载的官方 Chart 与 Recharts 折线图 |
| `src/components/layout/AppShell.tsx` | 公共导航与顶部栏 |
| `src/components/ui` | CLI 安装的官方组件 |
| `src/components/artwork` | 设计稿组合插图 |
| `src/data` | 展示数据和素材引用 |
| `src/index.css` | 官方 Tailwind、shadcn 样式入口 |
| `src/styles/qianqian.css` | 品牌颜色、字体及设计变量 |
| `src/styles/app.css` | 页面布局和已指定的导航动画 |
| `public/assets`、`public/fonts` | 页面实际使用的本地素材和字体 |

已支持页面切换、Logo 固定的左侧导航滑入、组件自带的 hover 和焦点反馈、输入、Tabs 及提示词分类选中。导航 hover 使用 sidebar 变量。客服、帮助、发送等按钮目前保留组件默认反馈，没有连接业务动作。素材曝光量、询盘总量、线索数量切换会更新真实绘制的曲线、坐标、悬停提示和模拟数值。

业务总览与素材趋势分别持有本区域的日期筛选。本周从周一至当前时间，本月从月初至当前时间，不生成未来数据；日期选择器禁用今天之后的日期。自定义采用官方 Popover + Calendar 双月历，先选择开始/结束日期，确认后才应用；取消、Esc、点击外部均不提交，重新打开恢复已应用范围。单日、跨月均支持。

趋势以每 5 分钟的模拟事件量为基础，单个完整自然日有 288 个采样点，较长范围按相邻采样聚合到最多 480 个点，保留密集涨跌和准确合计。当前未结束的采样区间每 5 秒更新一次，历史记录稳定；单日横轴显示时分，悬停显示日期、时分秒与具体数值。图表使用细折线和 2% 淡色填充，不进行平滑插值或每次刷新重播动画。两个区域选择相同范围时，询盘和线索图表的合计与业务汇总一致。以上仍为模拟数据，并未连接实时服务；接入 API 时替换 dashboard-mock 的记录获取与刷新逻辑，保留组件的日期与指标状态。

后续接入接口时可替换 `src/data` 和页面展示值，再补充对应按钮回调。修改主题优先调整变量，避免覆盖官方组件的选中、hover、focus-visible 等状态。

人物卡片区域悬停时横向展开，鼠标在整排卡片及其间隙内移动时保持展开，移出整个区域后收回。当前选中的角色始终为第一张，其余卡片从它后方展开。点击角色立即开始收起，选中的卡片回到最前方，并更新当前身份；输入草稿保留。键盘可打开选择并用 Esc 收起。展开、收起使用 700ms 缓动，展开时有 45ms 卡片错峰，后排卡片在归位后隐藏。动画参数集中在 `src/styles/app.css` 的 expert-switcher 规则中，并支持系统减少动态效果设置。人物和用量仍为本地展示数据。

对话输入框位于人物卡片上层，保留原生输入组件的聚焦样式。下方光晕直接在原 SVG 内对三个渐变色标添加 8 秒错相循环，不新增覆盖层；原有路径、780×196 画布、透明度与 20px 模糊参数不变。装饰层不接收鼠标事件，系统减少动态效果时显示原静态配色。

侧栏菜单使用官方 SidebarProvider、SidebarMenu、SidebarMenuItem、SidebarMenuButton 组合，已实现的页面导航通过 render 渲染真实链接。现有 240px 布局、配色、Logo 固定和两级导航滑动保留在页面样式中；SidebarMenuButton 源码没有修改。客服和顶部栏中的操作按钮仍使用 Button。

页面外框占满窗口高度，左侧导航及右侧 56px 顶部栏固定，只有 main.page-content 内部滚动；切换页面时内容滚动位置归零。工作台素材趋势区域加高至 480px，图表及骨架占位同步调整。

AI 对话页面也默认演示 800ms 加载：人物、身份、人物问候语、三个提示词分类及四条提示词均展示流光骨架，再以 600ms 交叉渐变出现。输入框一直可编辑，发送按钮在加载期间禁用，输入框白底保持不透明，草稿不因加载完成或切换角色而丢失。接入请求状态时使用 `<ChatPage loading={isPending} />` 替代演示计时。

工作台首次进入或返回时，主体先展示 800ms 骨架屏，灰色占位带 1.6 秒循环流光。加载完成后，骨架和预先挂载的内容以 600ms 交叉淡出、淡入，区域尺寸保持一致；导航和顶部栏始终可用，隐藏内容在加载时不可交互。系统减少动态效果时关闭流光和过渡。这是本地数据的预览延迟，接入真实接口时传入 `<DashboardPage loading={isPending} />` 即可由请求状态控制，不再运行演示计时。

AI 对话2打开角色弹窗时立即清除背景颜色；无论确认、取消、Esc或点击外部关闭，都会重新播放一轮最终角色的动图，并从白色用500ms渐入对应背景颜色。取消不应用角色草稿。人物和文字直接切换，没有淡入淡出，也不进行背景流动。原 AI 对话页的总监和社媒运营专家卡片无论是否选中均使用对应动图，播放一轮后停在末帧；其他角色保留静态图。卡片各自记录重播次数，切换或弹窗确认时仅重播选中人物，另一张卡片保持原播放状态及末帧。两种展示共用 expertAnimations 素材映射，均播放一轮后停末帧。


## 人物素材加载优化

角色静态卡片、角色目录头像、顶部账户头像和品牌头像均按实际展示尺寸生成 WebP，并内联到应用。10 张卡片图和 11 张头像合计约 100KB，取消了原来每张约 0.6～1.5MB 的 PNG 请求；头像使用 96px，静态卡片图使用 180px 或 320px，保留高于界面展示尺寸的分辨率。浏览器图标也改为轻量 WebP。原始图片仍保留为设计素材。

两个人物优先使用透明 WebM 动画：总监 386,269 字节、社媒 317,318 字节，较原始 2,969,156 / 2,162,794 字节的 WebP 减少约 85%～87%。保留 320×240 画布、24fps、79/67 帧及 3.292/2.792 秒时长，播放一轮后停留末帧，不循环。线上通过 jsDelivr CDN 用普通 GET 一次下载并缓存小体积动画，完整缓存后播放，避免视频 Range 请求未命中缓存以及播放中途缓冲。CDN 路径固定到当前部署的 Git 提交，避免沿用旧素材缓存；CDN 请求出错或超过 10 秒时自动切回 GitHub Pages 原地址。

`src/components/ExpertAnimation.tsx` 统一管理播放。`src/assets/*-poster.webp` 是同一动画的首帧，通过 Vite 内联进应用，不依赖单独的图片请求；加载或网络失败时显示对应人物，避免人物区域空白。已下载的视频通过同一播放器重置播放进度，重播不重新请求素材，也不影响另一张卡片。

浏览器不支持视频解码或透明通道时自动改用 `director-optimized.webp` / `social-optimized.webp`（约 974KB / 811KB）。后备 WebP 复用 Blob 数据，并在播放器卸载时释放独立播放 URL。CDN、原站视频和 WebP 请求都失败时，仍保留内联人物预览图。

工作台使用的数字和中文单位字体增加轻量 WOFF2 子集（合计约 134KB，原文件合计约 8.37MB），减少与人物素材争抢带宽。完整字体保留，显示子集以外的文字时仍可补充加载。更新页面文案后可选执行 `pip install fonttools brotli` 和 `python scripts/subset-fonts.py` 重新生成；正常 `npm ci`、开发和部署不需要 Python。

验证包含：慢网与请求阻断、透明通道检测、CDN 错误及超时后备、格式后备、重复切换、仅选中人物重播、末帧稳定，以及各页面字体请求。线上由 GitHub Pages 自动部署；首次打开网页本身仍需要能够访问 GitHub Pages 的网络。

部署工作流自动提供 `VITE_ASSET_REVISION=${{ github.sha }}`，用于 CDN 版本路径。本地不设置该变量，人物资源全部从本地加载；如需禁用 CDN，可移除工作流中的此变量。
