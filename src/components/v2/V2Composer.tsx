import { useEffect, useRef, useState, type ReactNode } from "react"
import { v2Assets as a } from "@/data/v2-assets"
import { getExpert, type ExpertId } from "@/data/experts"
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
import { ComposerUploadMenu, ComposerAttachmentList } from "./ComposerUploadMenu"
import { useComposerAttachments } from "@/hooks/use-composer-attachments"
import { useComposerAutosize } from "@/hooks/use-composer-autosize"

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
  roleControl,
  expertId,
  compactRoleControl,
  compactSendIcon,
  suggestions,
  enableUploads = false,
}: {
  enableUploads?: boolean
  suggestions?: readonly string[]
  compactRoleControl?: ReactNode
  compactSendIcon?: string
  expertId?: ExpertId
  roleControl?: ReactNode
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
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const { attachments, addFiles, removeFile, clearFiles } = useComposerAttachments()
  useComposerAutosize(rootRef, textareaRef, enableUploads, draft, attachments.length > 0)
  const [suggestion, setSuggestion] = useState({ index: 0, animate: false })
  const [previousSuggestions, setPreviousSuggestions] = useState(suggestions)
  if (previousSuggestions !== suggestions) {
    setPreviousSuggestions(suggestions)
    setSuggestion({ index: 0, animate: false })
  }
  const suggestionCount = suggestions?.length ?? 0
  const currentSuggestion = suggestionCount ? suggestions![suggestion.index % suggestionCount] : undefined
  useEffect(() => {
    if (suggestionCount < 2) return
    const timer = window.setInterval(() => {
      setSuggestion((previous) => ({ index: previous.index + 1, animate: true }))
    }, 5000)
    return () => window.clearInterval(timer)
  }, [suggestionCount, suggestions])
  useEffect(() => {
    if (!suggestionCount || suggestion.index < suggestionCount) return
    const timer = window.setTimeout(() => setSuggestion({ index: 0, animate: false }), 300)
    return () => window.clearTimeout(timer)
  }, [suggestion.index, suggestionCount])
  const expert = getExpert(expertId ?? (home ? "market" : "content"))
  function send() {
    if (draft.trim()) {
      onSend(draft.trim())
      setDraft("")
      if (enableUploads) clearFiles()
    }
  }
  return (
    <div ref={rootRef} data-uploads={enableUploads} className={`v2-composer ${home ? "v2-composer--home" : ""}`}
      onDragOver={(event) => { if (enableUploads && event.dataTransfer.types.includes("Files")) event.preventDefault() }}
      onDrop={(event) => { if (enableUploads && event.dataTransfer.files.length) { event.preventDefault(); addFiles(Array.from(event.dataTransfer.files)) } }}
      onPaste={(event) => { if (enableUploads && event.clipboardData.files.length) { event.preventDefault(); addFiles(Array.from(event.clipboardData.files)) } }}>
      <InputGroup className="v2-composer-field has-disabled:bg-background has-disabled:opacity-100 has-[[data-slot=input-group-control]:focus-visible]:ring-0"
        onClick={(event) => {
          if (!(event.target as HTMLElement).closest("button,input,textarea,a,[role=combobox],[role=option]")) textareaRef.current?.focus()
        }}>
        {compactRoleControl}
        <div className="v2-composer-body">
        {enableUploads && attachments.length > 0 && <ComposerAttachmentList attachments={attachments} onRemove={removeFile} />}
        <InputGroupTextarea
          ref={textareaRef}
          rows={1}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          aria-label={`向${expert.name}提问`}
          placeholder={suggestionCount ? undefined : `向 ${expert.name} 提问...`}
          aria-placeholder={currentSuggestion}
          className="v2-input-textarea"
          onKeyDown={(event) => {
            if (
              event.key === "Enter" &&
              !event.shiftKey &&
              !event.nativeEvent.isComposing
            ) {
              event.preventDefault()
              if (!draft.trim() && currentSuggestion) setDraft(currentSuggestion)
              else send()
            }
          }}
        />
        {suggestionCount > 0 && !draft && (
          <div className="v2-suggested-placeholder" aria-hidden="true">
            <div className="v2-suggestion-track" data-animate={suggestion.animate} style={{ transform: `translateY(-${suggestion.index * 24}px)` }}>
              {[...suggestions!, suggestions![0]].map((text, index) => <span key={index}>{text}</span>)}
            </div>
          </div>
        )}
        </div>
        <InputGroupAddon align="block-end" className="v2-composer-toolbar">
          {enableUploads ? <ComposerUploadMenu onFiles={addFiles} /> : <><InputGroupButton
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
          </>}
          {roleControl}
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
              disabled={!draft.trim()}
              onClick={send}
            >
              <Glyph
                src={a.composer.imgHugeiconsStrokeRoundedArrowsArrowUp02}
              />
              {compactSendIcon && <Glyph src={compactSendIcon} />}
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
