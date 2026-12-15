import { useState, type ComponentProps } from "react"
import { expertDirectory, getExpert } from "@/data/experts"
import { v2Assets as a } from "@/data/v2-assets"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { V2Composer } from "./V2Composer"
import { Glyph } from "./V2Shared"
import { PageScrollArea } from "@/components/PageScrollArea"

const ratios = [
  ["智能", a.chat.imgHugeiconsStrokeRoundedInterfaceFullScreen],
  ["1:1", a.chat.img],
  ["3:4", a.chat.img1],
  ["4:3", a.chat.img2],
  ["9:16", a.chat.img3],
  ["16:9", a.chat.img4],
  ["2:3", a.chat.img5],
  ["3:2", a.chat.img6],
  ["21:9", a.chat.img7],
]

function ProcessDisclosure() {
  return (
    <Collapsible>
      <CollapsibleTrigger
        render={<Button variant="ghost" className="v2-process-trigger" />}
      >
        <Glyph src={a.chat.imgHugeiconsStrokeRoundedDevelopmentAiBrain02} />
        <span>思考与执行过程</span>
        <Glyph src={a.chat.imgHugeiconsStrokeRoundedArrowsChevronDown1} />
      </CollapsibleTrigger>
      <CollapsibleContent className="v2-process-details">
        已接收需求，正在确认产品图的比例、清晰度和生成张数。
      </CollapsibleContent>
    </Collapsible>
  )
}

function GenerationSettings() {
  const [ratio, setRatio] = useState("智能")
  const [quality, setQuality] = useState("高清")
  const [count, setCount] = useState("1")
  const [confirmed, setConfirmed] = useState(false)
  function choose(setter: (value: string) => void, values: string[]) {
    if (values[0]) {
      setter(values[0])
      setConfirmed(false)
    }
  }
  return (
    <>
      <Card className="v2-generation-settings">
        <div className="v2-settings-main">
          <h3>生图设置</h3>
          <div className="v2-setting-groups">
            <div>
              <label id="v2-ratio-label">选择比例</label>
              <ToggleGroup
                aria-labelledby="v2-ratio-label"
                value={[ratio]}
                onValueChange={(values) => choose(setRatio, values)}
                spacing={0}
                className="v2-choice-group v2-ratio-group"
              >
                {ratios.map(([label, icon]) => (
                  <ToggleGroupItem
                    key={label}
                    value={label}
                    aria-label={`图片比例 ${label}`}
                    className="v2-choice-item"
                  >
                    <Glyph src={icon} />
                    <span>{label}</span>
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <div>
              <label id="v2-quality-label">选择分辨率</label>
              <ToggleGroup
                aria-labelledby="v2-quality-label"
                value={[quality]}
                onValueChange={(values) => choose(setQuality, values)}
                spacing={0}
                className="v2-choice-group"
              >
                {["高清", "标清"].map((value) => (
                  <ToggleGroupItem
                    key={value}
                    value={value}
                    className="v2-choice-item"
                  >
                    {value}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
            <div>
              <label id="v2-count-label">选择生成数量</label>
              <ToggleGroup
                aria-labelledby="v2-count-label"
                value={[count]}
                onValueChange={(values) => choose(setCount, values)}
                spacing={0}
                className="v2-choice-group"
              >
                {["1", "2", "3", "4"].map((value) => (
                  <ToggleGroupItem
                    key={value}
                    value={value}
                    aria-label={`生成 ${value} 张`}
                    className="v2-choice-item"
                  >
                    {value}
                  </ToggleGroupItem>
                ))}
              </ToggleGroup>
            </div>
          </div>
        </div>
        <div className="v2-settings-footer">
          <span className="v2-generation-cost">
            <Glyph src={a.chat.imgHugeiconsStrokeRoundedDevelopmentSparkle1} />
            {Number(count) * 20}
          </span>
          <Button onClick={() => setConfirmed(true)} disabled={confirmed}>
            {confirmed ? "已确认" : "确认"}
          </Button>
        </div>
      </Card>
      {confirmed && (
        <p className="v2-confirmation" role="status">
          已确认：{count} 张{quality}图片，比例为{ratio}。
        </p>
      )}
    </>
  )
}

function AssistantHeader({ expert = false }: { expert?: boolean }) {
  const person = getExpert(expert ? "content" : "market")
  return (
    <div className="v2-assistant-header">
      <Avatar className="v2-message-avatar">
        <AvatarImage
          src={expertDirectory.find((entry) => entry.id === person.id)!.avatar}
          alt={person.name}
        />
      </Avatar>
      <strong>{person.name}</strong>
      <img
        className="v2-speaker-separator"
        src={a.chat.imgVector6101}
        alt=""
        width={1}
        height={12}
      />
      <span>{person.role}</span>
    </div>
  )
}

export function V2Conversation({ prompt, overlayScroll = false, composerProps }: {
  prompt: string
  overlayScroll?: boolean
  composerProps?: Pick<ComponentProps<typeof V2Composer>, "expertId" | "suggestions" | "roleControl" | "enableUploads">
}) {
  const [messages, setMessages] = useState<string[]>([])
  return (
    <section className="v2-conversation" aria-label="芊芊 agent 对话">
      <PageScrollArea overlay={overlayScroll} className="v2-message-scroll">
        <div className="v2-messages">
          <div className="v2-user-message">{prompt}</div>
          <article className="v2-assistant-message">
            <AssistantHeader />
            <div className="v2-assistant-body">
              <ProcessDisclosure />
              <p>
                好的，需求已经收到，我会请{getExpert("content").role}{getExpert("content").name}来帮您完成这个需求。
              </p>
            </div>
          </article>
          <article className="v2-assistant-message">
            <AssistantHeader expert />
            <div className="v2-assistant-body">
              <ProcessDisclosure />
              <div className="v2-expert-reply">
                <p>
                  {prompt.includes("鞋")
                    ? "好的，接下来由我来完成鞋子产品图的生成需求。"
                    : "好的，接下来由我来帮您完成这个需求。"}
                </p>
                <p>
                  生成前，我先把方案定下来：先确认款式、平台、风格与张数，出生成方案给你过目，你确认后再调用生成。
                </p>
              </div>
              <GenerationSettings />
            </div>
          </article>
          {messages.map((message, index) => (
            <div className="v2-user-message" key={`${index}-${message}`}>
              {message}
            </div>
          ))}
        </div>
      </PageScrollArea>
      <div className="v2-conversation-composer">
        <V2Composer
          {...composerProps}
          onSend={(message) => {
            setMessages((values) => [...values, message])
            requestAnimationFrame(() => {
              const scroller = document.querySelector(".v2-message-scroll")
              scroller?.scrollTo({
                top: scroller.scrollHeight,
                behavior: "smooth",
              })
            })
          }}
        />
      </div>
    </section>
  )
}
