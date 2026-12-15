import { useCallback, useLayoutEffect, useRef, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import { File01Icon } from "@hugeicons/core-free-icons"
import { Button } from "@/components/ui/button"
import { InputGroupButton } from "@/components/ui/input-group"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu"
import type { ComposerAttachment } from "@/hooks/use-composer-attachments"
import { Glyph } from "./V2Shared"
import { v2Assets } from "@/data/v2-assets"

const base = `${import.meta.env.BASE_URL}assets/composer/`

export function ComposerUploadMenu({
  onFiles,
}: {
  onFiles: (files: File[]) => void
}) {
  const picker = useRef<HTMLInputElement>(null)
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <InputGroupButton
              size="icon-sm"
              className="rounded-full"
              aria-label="添加附件"
            />
          }
        >
          <Glyph
            src={v2Assets.composer.imgHugeiconsStrokeRoundedSystemPlusSign}
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="composer-upload-menu w-60"
          side="bottom"
          align="start"
          sideOffset={8}
        >
          <DropdownMenuItem onClick={() => picker.current?.click()}>
            <Glyph src={base + "upload.svg"} />
            上传文件
          </DropdownMenuItem>
          <DropdownMenuItem disabled>
            <Glyph src={base + "library.svg"} />
            从素材中添加
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          {[
            ["技能", "skills"],
            ["能力", "settings"],
            ["知识库", "knowledge"],
          ].map(([label, icon]) => (
            <DropdownMenuSub key={icon}>
              <DropdownMenuSubTrigger className="[&>svg]:hidden">
                <Glyph src={base + icon + ".svg"} />
                {label}
                <img
                  className="ml-auto"
                  src={base + "chevron.svg"}
                  width={16}
                  height={16}
                  alt=""
                />
              </DropdownMenuSubTrigger>
              <DropdownMenuSubContent>
                <DropdownMenuItem disabled>暂无可用{label}</DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuSub>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      <input
        ref={picker}
        hidden
        type="file"
        multiple
        aria-label="选择上传文件"
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []))
          event.target.value = ""
        }}
      />
    </>
  )
}

export function ComposerAttachmentList({
  attachments,
  onRemove,
}: {
  attachments: ComposerAttachment[]
  onRemove: (id: string) => void
}) {
  const viewport = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState({ left: false, right: false })
  const updateOverflow = useCallback(() => {
    const element = viewport.current!
    const bounds = element.getBoundingClientRect()
    element.querySelectorAll<HTMLElement>(".composer-attachment").forEach((item) => {
      const close = item.querySelector<HTMLElement>(".composer-attachment-remove")!
      const edge = item.getBoundingClientRect().right
      const visibleRight = Math.min(bounds.right - 6, Math.max(bounds.left + 30, edge + 6))
      close.style.right = `${edge - visibleRight}px`
    })
    const next = {
      left: element.scrollLeft > 1,
      right: element.scrollLeft + element.clientWidth < element.scrollWidth - 1,
    }
    setOverflow((previous) =>
      previous.left === next.left && previous.right === next.right
        ? previous
        : next
    )
  }, [])
  useLayoutEffect(() => {
    updateOverflow()
    const observer = new ResizeObserver(updateOverflow)
    observer.observe(viewport.current!)
    return () => observer.disconnect()
  }, [attachments.length, updateOverflow])
  function scroll(direction: number) {
    const element = viewport.current!
    element.scrollBy({
      left:
        direction *
        Math.max(72, Math.floor(element.clientWidth / 72) * 72 - 72),
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    })
  }
  return (
    <div
      className="composer-attachments"
      data-overflow-left={overflow.left}
      data-overflow-right={overflow.right}
    >
      <div
        ref={viewport}
        className="composer-attachment-viewport"
        aria-label="已添加的附件"
        role="list"
        onScroll={updateOverflow}
      >
        {attachments.map(({ id, file, preview }) => (
          <div key={id} className="composer-attachment" role="listitem">
            <Button
              variant="ghost"
              className="composer-attachment-preview"
              aria-label={file.name}
            >
              {file.type.startsWith("image/") ? (
                <img src={preview} alt={file.name} />
              ) : file.type.startsWith("video/") ? (
                <video
                  src={preview}
                  muted
                  preload="metadata"
                  aria-label={file.name}
                />
              ) : (
                <>
                  <HugeiconsIcon
                    icon={File01Icon}
                    size={24}
                    strokeWidth={1.5}
                  />
                  <span>{file.name}</span>
                </>
              )}
            </Button>
            <Button
              variant="ghost"
              size="icon-xs"
              className="composer-attachment-remove"
              aria-label={`移除附件 ${file.name}`}
              onClick={() => onRemove(id)}
            >
              <img src={base + "remove.svg"} width={12} height={12} alt="" />
            </Button>
          </div>
        ))}
      </div>
      {overflow.left && (
        <Button
          variant="outline"
          size="icon-xs"
          className="composer-attachment-nav composer-attachment-prev"
          aria-label="查看前面的附件"
          onClick={() => scroll(-1)}
        >
          <img
            src={base + "attachment-next.svg"}
            width={12}
            height={12}
            alt=""
          />
        </Button>
      )}
      {overflow.right && (
        <Button
          variant="outline"
          size="icon-xs"
          className="composer-attachment-nav composer-attachment-next"
          aria-label="查看后面的附件"
          onClick={() => scroll(1)}
        >
          <img
            src={base + "attachment-next.svg"}
            width={12}
            height={12}
            alt=""
          />
        </Button>
      )}
    </div>
  )
}
