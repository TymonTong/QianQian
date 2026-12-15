import { useEffect, useRef, useState } from "react"
import { assets } from "@/data/assets"
import { experts, type ExpertId } from "@/data/experts"
import {
  chatPrompts,
  promptCategories,
  type PromptCategory,
} from "@/data/chat-prompts"
import { Button } from "@/components/ui/button"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Icon } from "@/components/shared"
import { ExpertSwitcher } from "@/components/ExpertSwitcher"
import { PromptSkeleton } from "@/components/ChatSkeleton"

export function ChatPage({
  loading,
  variant = "cards",
}: {
  loading?: boolean
  variant?: "cards" | "portrait"
}) {
  const [previewLoading, setPreviewLoading] = useState(true)
  const isLoading = loading ?? previewLoading
  useEffect(() => {
    if (loading !== undefined) return
    const timer = window.setTimeout(() => setPreviewLoading(false), 800)
    return () => window.clearTimeout(timer)
  }, [loading])
  const [selectedExpert, setSelectedExpert] = useState<ExpertId>(experts[0].id)
  const [draft, setDraft] = useState("")
  const composerRef = useRef<HTMLTextAreaElement>(null)
  const [promptCategory, setPromptCategory] =
    useState<PromptCategory>("市场调研")
  return (
    <div
      className={`chat-page ${variant === "portrait" ? "chat-page--portrait" : ""}`}
      aria-busy={isLoading}
      data-state={isLoading ? "loading" : "ready"}
    >
      {isLoading && (
        <span className="sr-only" role="status">
          {variant === "portrait" ? "提示词正在加载" : "对话专家和提示词正在加载"}
        </span>
      )}
      <div className="chat-content">
        <div className="chat-welcome">
          <ExpertSwitcher
            selectedId={selectedExpert}
            onSelect={setSelectedExpert}
            loading={variant === "portrait" ? false : isLoading}
            variant={variant}
          />
        </div>
        <div className="composer-wrap">
          {variant === "cards" && (
            <div className="composer-glow" aria-hidden="true">
              <img src={assets.chat.imgUnion1} alt="" />
            </div>
          )}
          <InputGroup className="chat-composer bg-background has-disabled:bg-background has-disabled:opacity-100 has-[[data-slot=input-group-control]:focus-visible]:ring-0">
            <InputGroupTextarea
              ref={composerRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              className="px-4 pt-4"
              aria-label={`向${experts.find((expert) => expert.id === selectedExpert)!.name}提问`}
              placeholder={`向 ${experts.find((expert) => expert.id === selectedExpert)!.name} 提问...`}
            />
            <InputGroupAddon
              align="block-end"
              className="composer-actions justify-between px-4 pb-4"
            >
              <Button variant="secondary" size="icon" aria-label="添加附件">
                <Icon name="imgHugeiconsStrokeRoundedSystemPlusSign1" />
              </Button>
              <Button
                size="icon"
                className={
                  variant === "portrait"
                    ? "bg-foreground text-background hover:bg-foreground/80"
                    : undefined
                }
                aria-label="发送消息"
                disabled={isLoading}
              >
                <Icon name="imgHugeiconsStrokeRoundedArrowsArrowUp02" />
              </Button>
            </InputGroupAddon>
          </InputGroup>
        </div>
        <div className="prompt-section">
          <PromptSkeleton />
          <div
            className="chat-loading-content"
            aria-hidden={isLoading}
            inert={isLoading}
          >
            <ToggleGroup
              value={[promptCategory]}
              onValueChange={(values) => {
                const category = promptCategories.find(
                  (item) => item === values[0]
                )
                if (category) setPromptCategory(category)
              }}
              spacing={3}
              className="prompt-categories"
              aria-label="提示词分类"
            >
              {promptCategories.map((label) => (
                <ToggleGroupItem
                  key={label}
                  value={label}
                  className="w-24 rounded-full"
                >
                  {label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            <ul className="prompt-list" aria-label={`${promptCategory}提示词`}>
              {chatPrompts[promptCategory].map((prompt) => (
                <li key={prompt}>
                  <Button
                    variant="ghost"
                    className="prompt-suggestion group border-0 font-normal text-muted-foreground active:not-aria-[haspopup]:translate-y-0"
                    onClick={() => {
                      setDraft(prompt)
                      composerRef.current?.focus({ preventScroll: true })
                    }}
                  >
                    <span>{prompt}</span>
                    <Icon
                      name="imgHugeiconsStrokeRoundedArrowsArrowUpRight01"
                      className="opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
