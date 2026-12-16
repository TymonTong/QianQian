import { useLayoutEffect, useRef, useState } from "react"
import { Popover as Primitive } from "@base-ui/react/popover"
import { Button } from "@/components/ui/button"
import { Popover, PopoverDescription, PopoverTitle } from "@/components/ui/popover"
import "@/styles/workbench-guide.css"

const steps = [
  {
    target: ".final-floating-composer .v2-composer-field", side: "bottom", radius: 24,
    title: "直接和助手沟通",
    description: "写下你想完成的工作，按回车发送。输入框为空时，按一次回车可先填入当前建议。",
  },
  {
    target: ".final-role-options", side: "bottom", radius: 16,
    title: "切换工作助手",
    description: "鼠标移到人物上，点击卡片即可换人。让小林创作内容，或找 Aina 讨论社媒运营。",
  },
  {
    target: ".final-data", side: "top", radius: 20,
    title: "看懂数据大盘",
    description: "在芊芊的工作台查看新增线索、客户、商机和询盘。切换本周、本月或自定义时段，即可比较业务变化。",
  },
  {
    target: ".final-data [data-slot=dialog-trigger]", side: "bottom", radius: 8,
    title: "查看详细数据",
    description: "进入数据驾驶舱，查看当前时段各渠道的发布、互动和线索转化明细。",
  },
  {
    target: ".final-quick", side: "left", radius: 20,
    title: "快速处理待办",
    description: "查看待跟进的线索、客户、询盘和异常任务。点击卡片，进入对应模块。",
  },
  {
    target: '.v2-main-nav [aria-label="芊芊AI"]', side: "right", radius: 10,
    title: "把明确的工作交给芊芊AI",
    description: "已经有明确的工作任务？点击「芊芊AI」，直接告诉助手要做什么，在对话中继续推进。",
  },
] as const

type Bounds = { left: number; top: number; width: number; height: number }

export function WorkbenchGuide({ viewport: outer, step, onStep, onClose, cockpitOpen, onOpenCockpit }: {
  viewport: HTMLDivElement
  step: number
  onStep: (step: number) => void
  onClose: () => void
  cockpitOpen: boolean
  onOpenCockpit: () => void
}) {
  const item = steps[step]
  const spotlight = useRef<HTMLDivElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const [bounds, setBounds] = useState<Bounds | null>(null)
  const originalPosition = useRef<{ main: HTMLElement; top: number; left: number } | null>(null)

  function close() {
    const saved = originalPosition.current
    onClose()
    // The content specialist's dashboard regains its original height after the guide unmounts.
    requestAnimationFrame(() => {
      if (!saved?.main.isConnected) return
      saved.main.scrollTop = saved.top
      outer.scrollLeft = saved.left
    })
  }

  useLayoutEffect(() => {
    const main = outer.querySelector<HTMLElement>(".v2-page-content")!
    originalPosition.current ??= { main, top: main.scrollTop, left: outer.scrollLeft }
    const header = outer.querySelector<HTMLElement>(".v2-topbar")!
    let frame = 0
    let target: HTMLElement | null = null
    function measure() {
      if (!target) return
      const box = target.getBoundingClientRect()
      const left = Math.max(2, box.left - 4)
      const top = Math.max(2, box.top - 4)
      const width = Math.max(0, Math.min(outer.clientWidth - 2, box.right + 4) - left)
      const height = Math.max(0, Math.min(outer.clientHeight - 2, box.bottom + 4) - top)
      setBounds((old) => old && old.left === left && old.top === top && old.width === width && old.height === height
        ? old : { left, top, width, height })
    }
    function reveal() {
      if (!target) return
      if (step < 2) main.scrollTop = 0
      const box = target.getBoundingClientRect()
      const top = header.getBoundingClientRect().bottom + 16
      const bottom = main.getBoundingClientRect().bottom - 16
      if (step >= 2 && step < 5) {
        if (box.bottom > bottom) main.scrollTop += box.bottom - bottom
        else if (box.top < top) main.scrollTop += box.top - top
      }
      if (box.left < 8 || box.right > outer.clientWidth - 8) {
        outer.scrollLeft += box.left + box.width / 2 - outer.clientWidth / 2
      }
      measure()
    }
    const resize = new ResizeObserver(reveal)
    function attach() {
      target = outer.querySelector<HTMLElement>(item.target)
      if (!target) return
      pending.disconnect()
      resize.observe(target)
      resize.observe(main)
      reveal()
    }
    // The floating input is portalled after its dashboard placeholder mounts.
    const pending = new MutationObserver(attach)
    pending.observe(outer, { childList: true, subtree: true })
    attach()
    const afterScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(measure)
    }
    window.addEventListener("resize", reveal)
    outer.addEventListener("scroll", afterScroll, true)
    return () => {
      cancelAnimationFrame(frame)
      pending.disconnect()
      resize.disconnect()
      window.removeEventListener("resize", reveal)
      outer.removeEventListener("scroll", afterScroll, true)
    }
  }, [item, step, outer])

  if (!bounds || cockpitOpen) return null
  const last = step === steps.length - 1
  return (
    <Popover modal open onOpenChange={(open, details) => {
      if (!open && (details.reason === "escape-key" || details.reason === "close-press")) close()
    }}>
      <Primitive.Portal>
        <Primitive.Backdrop className="workbench-guide-backdrop">
          <div ref={spotlight} className="workbench-guide-spot" style={{ ...bounds, borderRadius: item.radius }}>
            {step === 3 && <button type="button" tabIndex={-1} aria-hidden="true" className="workbench-guide-hit" onClick={onOpenCockpit} />}
          </div>
        </Primitive.Backdrop>
        <Primitive.Positioner className="workbench-guide-position" positionMethod="fixed" anchor={spotlight}
          side={item.side} sideOffset={14} collisionPadding={12} arrowPadding={18}
          collisionAvoidance={{ side: "flip", align: "shift", fallbackAxisSide: "end" }}>
          <Primitive.Popup className="workbench-guide-card" initialFocus={next}>
            <Primitive.Arrow className="workbench-guide-arrow" />
            <div aria-live="polite" aria-atomic="true">
              <div key={item.title} className="workbench-guide-copy">
                <div className="workbench-guide-heading">
                  <PopoverTitle>{item.title}</PopoverTitle>
                  <span aria-label={`第 ${step + 1} 步，共 ${steps.length} 步`}>{step + 1} / {steps.length}</span>
                </div>
                <PopoverDescription>
                  {step === 3 && <>点击<Button variant="link" size="sm" className="workbench-guide-link" onClick={onOpenCockpit}>查看全部数据</Button>，</>}
                  {item.description}
                </PopoverDescription>
              </div>
            </div>
            <div className="workbench-guide-actions">
              <Primitive.Close render={<Button variant="ghost" size="sm" />}>跳过</Primitive.Close>
              {step > 0 && <Button variant="ghost" size="sm" onClick={() => onStep(step - 1)}>上一步</Button>}
              <Button ref={next} size="sm" onClick={() => last ? close() : onStep(step + 1)}>
                {last ? "完成" : "下一步"}
              </Button>
            </div>
          </Primitive.Popup>
        </Primitive.Positioner>
      </Primitive.Portal>
    </Popover>
  )
}
