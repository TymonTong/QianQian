import type { ComponentProps } from "react"
import { expertDirectory, type ExpertId } from "@/data/experts"
import { Button } from "@/components/ui/button"
import {
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Icon } from "@/components/shared"

export function ExpertDirectory({
  value,
  onValueChange,
  search,
  onSearchChange,
  onConfirm,
  finalFocus,
}: {
  value: ExpertId
  onValueChange: (value: ExpertId) => void
  search: string
  onSearchChange: (value: string) => void
  onConfirm: () => void
  finalFocus: ComponentProps<typeof DialogContent>["finalFocus"]
}) {
  const filtered = expertDirectory.filter((expert) =>
    `${expert.name}${expert.role}`.toLowerCase().includes(search.trim().toLowerCase())
  )
  return (
    <DialogContent
      className="expert-directory flex h-[640px] max-h-[calc(100dvh-32px)] flex-col gap-0 rounded-xl border border-border p-0 ring-0 sm:max-w-[860px]"
      initialFocus={false}
      finalFocus={finalFocus}
    >
      <div className="flex min-h-0 flex-1 flex-col gap-4 px-6 pt-4 pb-4">
        <DialogTitle className="leading-6">切换专家</DialogTitle>
        <DialogDescription className="sr-only">
          选择一位专家，点击开始对话应用；关闭弹窗保留原角色和输入内容。
        </DialogDescription>
        <div className="flex shrink-0 items-center gap-2">
          <InputGroup className="w-[200px] shrink-0 bg-background">
            <InputGroupAddon>
              <Icon name="imgHugeiconsStrokeRoundedInterfaceSearch01" />
            </InputGroupAddon>
            <InputGroupInput
              type="search"
              placeholder="搜索专家名称"
              aria-label="搜索专家名称"
              value={search}
              onChange={(event) => onSearchChange(event.target.value)}
            />
          </InputGroup>
          <Button variant="ghost" size="xs">
            专家市场
            <Icon
              name="imgHugeiconsStrokeRoundedArrowsChevronRight"
              size={12}
            />
          </Button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">
          <RadioGroup
            name="directory-expert"
            value={value}
            onValueChange={onValueChange}
            className="grid grid-cols-2 items-start gap-2"
            aria-label="全部专家角色"
          >
            {filtered.map((expert) => (
              <div key={expert.id} className="group/role relative min-w-0">
                <FieldLabel className="role-choice h-[82px] w-full overflow-hidden rounded-xl bg-background has-data-checked:border-primary has-data-checked:bg-background has-[>[data-slot=field]]:rounded-xl has-[>[data-slot=field]]:not-has-[:disabled,[data-disabled]]:hover:bg-sidebar [&>[data-slot=field]]:p-4">
                  <Field
                    orientation="horizontal"
                    className="items-center gap-2"
                  >
                    <span className="sr-only">
                      <RadioGroupItem
                        value={expert.id}
                        aria-label={`${expert.name}，${expert.role}`}
                      />
                    </span>
                    <img
                      src={expert.avatar}
                      alt=""
                      width={48}
                      height={48}
                      className={`size-12 shrink-0 rounded-lg object-cover ${expert.id === "market" ? "bg-[#e1f7f1]" : ""}`}
                    />
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <div className="flex min-w-0 items-center gap-1 pr-11">
                        <span className="shrink-0 text-sm leading-5 font-medium">
                          {expert.role}
                        </span>
                        <span className="text-xs leading-4 whitespace-nowrap text-primary">
                          @{expert.name}
                        </span>
                      </div>
                      <span className="truncate text-xs leading-4 font-normal text-muted-foreground">
                        {expert.description}
                      </span>
                    </div>
                  </Field>
                </FieldLabel>
                <Button
                  variant="ghost"
                  size="xs"
                  aria-label={`查看${expert.role}详情`}
                  className="absolute top-[17px] right-3 h-5 gap-1 px-1 text-muted-foreground opacity-0 group-focus-within/role:opacity-100 group-hover/role:opacity-100 focus-visible:opacity-100"
                >
                  详情
                  <Icon
                    name="imgHugeiconsStrokeRoundedArrowsArrowUpRight01"
                    size={12}
                  />
                </Button>
              </div>
            ))}
          </RadioGroup>
          {filtered.length === 0 && (
            <p
              role="status"
              className="py-16 text-center text-sm text-muted-foreground"
            >
              未找到匹配的专家
            </p>
          )}
        </div>
      </div>
      <div className="flex shrink-0 justify-center rounded-b-xl border-t bg-muted/50 p-4">
        <Button size="lg" onClick={onConfirm}>
          开始对话
        </Button>
      </div>
    </DialogContent>
  )
}
