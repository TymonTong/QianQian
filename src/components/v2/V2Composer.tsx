import { useRef, useState } from "react"
import { v2Assets as a } from "@/data/v2-assets"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupTextarea,
} from "@/components/ui/input-group"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Glyph } from "./V2Shared"

const platforms = [
  ["LinkedIn", a.composer.imgImage13513452],
  ["电商平台", a.composer.imgImage13513453],
  ["TikTok", a.composer.imgImage13513454],
  ["Instagram", a.composer.imgImage13513455],
  ["X", a.composer.imgImage13513457],
  ["Facebook", a.composer.imgImage13513456],
]

export function V2Composer({
  home = false,
  onSend,
  value,
  onValueChange,
}: {
  home?: boolean
  onSend: (message: string) => void
  value?: string
  onValueChange?: (value: string) => void
}) {
  const [internalDraft, setInternalDraft] = useState("")
  const draft = value ?? internalDraft
  const setDraft = onValueChange ?? setInternalDraft
  const [connections, setConnections] = useState(true)
  const [files, setFiles] = useState<string[]>([])
  const fileRef = useRef<HTMLInputElement>(null)
  function send() {
    if (draft.trim()) {
      onSend(draft.trim())
      setDraft("")
    }
  }
  return (
    <div className={`v2-composer ${home ? "v2-composer--home" : ""}`}>
      <InputGroup className="v2-composer-field has-[[data-slot=input-group-control]:focus-visible]:ring-0">
        <InputGroupTextarea
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label={home ? "向芊芊提问" : "向 Aina 提问"}
          placeholder={home ? "向 芊芊 提问..." : "向 Aina 提问..."}
          className="v2-input-textarea"
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault()
              send()
            }
          }}
        />
        <InputGroupAddon align="block-end" className="v2-composer-toolbar">
          <InputGroupButton
            size="icon-sm"
            aria-label="添加附件"
            onClick={() => fileRef.current?.click()}
          >
            <Glyph src={a.composer.imgHugeiconsStrokeRoundedSystemPlusSign} />
          </InputGroupButton>
          <input
            ref={fileRef}
            hidden
            type="file"
            multiple
            onChange={(event) =>
              setFiles(
                Array.from(event.target.files ?? []).map((file) => file.name)
              )
            }
          />
          {files.length > 0 && (
            <span className="v2-file-count" title={files.join("、")}>
              已添加 {files.length} 个附件
            </span>
          )}
          <div className="v2-composer-end">
            <Select
              defaultValue="conversation"
              items={[{ value: "conversation", label: "对话" }]}
            >
              <SelectTrigger className="v2-mode-select" aria-label="对话模式">
                <SelectValue />
                <Glyph
                  src={a.composer.imgHugeiconsStrokeRoundedArrowsChevronDown}
                />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conversation">对话</SelectItem>
              </SelectContent>
            </Select>
            <InputGroupButton
              size="icon-sm"
              variant="default"
              className="v2-send-button"
              aria-label="发送消息"
              onClick={send}
            >
              <Glyph
                src={a.composer.imgHugeiconsStrokeRoundedArrowsArrowUp02}
              />
            </InputGroupButton>
          </div>
        </InputGroupAddon>
      </InputGroup>
      {home && connections && (
        <div className="v2-data-connections">
          <Button variant="ghost" className="v2-connect-button">
            <Glyph
              src={a.composer.imgHugeiconsStrokeRoundedDevelopmentPlugSocket}
            />
            接入更多数据...
          </Button>
          <div className="v2-platforms">
            {platforms.map(([name, src]) => (
              <Tooltip key={name}>
                <TooltipTrigger
                  render={<Button variant="ghost" className="v2-platform" />}
                  aria-label={name}
                >
                  <img src={src} alt="" width={16} height={16} />
                </TooltipTrigger>
                <TooltipContent>{name}</TooltipContent>
              </Tooltip>
            ))}
            <Button
              size="icon-xs"
              variant="ghost"
              aria-label="收起数据接入提示"
              onClick={() => setConnections(false)}
            >
              <Glyph src={a.composer.imgHugeiconsStrokeRoundedBrandsX} />
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
