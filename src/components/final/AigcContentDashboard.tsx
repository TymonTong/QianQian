import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Item, ItemContent, ItemTitle, ItemDescription } from "@/components/ui/item"

const tasks = [
  { title: "混剪素材", value: 216, total: 500, unit: "条", warning: "34条素材临近时间节点", tone: "orange" },
  { title: "创意视频", value: 2, total: 20, unit: "条", warning: "4条视频已逾期，请尽快处理", tone: "red" },
  { title: "社媒海报", value: 64, total: 50, unit: "张" },
  { title: "其他需求", value: 2, total: 3, unit: "个" },
]
const services = [
  { title: "视频复刻", description: "好广告，换成你的产品", image: "replicate" },
  { title: "批量混剪", description: "一组素材剪出多样创意", image: "montage" },
  { title: "真人口播", description: "让文字变成自然口播", image: "presenter" },
  { title: "片段重画", description: "重新生成指定片段", image: "redraw" },
  { title: "视频解析", description: "解析画面与镜头语言", image: "analysis" },
]

export function AigcContentDashboard() {
  const [period, setPeriod] = useState("week")
  const multiplier = period === "month" ? 4 : 1
  return (
    <div className="final-aigc-content">
      <Card className="final-card final-aigc-tasks">
        <div className="final-card-heading">
          <h2>任务安排</h2>
          <Tabs value={period} onValueChange={setPeriod} aria-label="任务安排时间范围">
            <TabsList><TabsTrigger value="week">本周</TabsTrigger><TabsTrigger value="month">本月</TabsTrigger></TabsList>
          </Tabs>
        </div>
        <div className="final-aigc-metrics">
          {tasks.map((task) => (
            <div className="final-aigc-metric" data-tone={task.tone} key={task.title}>
              <div>
                <h3>{task.title}{task.title === "其他需求" && <img src={`${import.meta.env.BASE_URL}assets/aigc/chevron-right.svg`} width={16} height={16} alt="" />}</h3>
                <div className="final-aigc-value"><strong>{task.value * multiplier}</strong><b>/{task.total * multiplier}</b><span>{task.unit}</span></div>
              </div>
              {task.warning && <Badge className="final-aigc-warning" data-tone={task.tone}>{task.warning}</Badge>}
            </div>
          ))}
        </div>
      </Card>
      <section className="final-aigc-services" aria-label="内容创作工具">
        {services.map((service) => (
          <Item key={service.title} className="final-aigc-service">
            <img src={`${import.meta.env.BASE_URL}assets/aigc/${service.image}.webp`} width={320} height={180} alt={service.title} />
            <ItemContent><ItemTitle>{service.title}</ItemTitle><ItemDescription>{service.description}</ItemDescription></ItemContent>
          </Item>
        ))}
      </section>
    </div>
  )
}
