import { useState, type ReactNode } from "react"
import { FinalShell } from "./FinalShell"
import { FinalDashboard } from "./FinalDashboard"
import { V2Conversation } from "@/components/v2/V2Conversation"
import type { FinalModule } from "@/data/final-navigation"
import type { ExpertId } from "@/data/experts"
import { expertPrompts } from "@/data/home-prompts"
import { ExpertSelect } from "@/components/ExpertSelect"
import "@/styles/v2.css"
import "@/styles/final.css"

export default function FinalPrototype({ page, onNavigate, versionControl }: {
  page: "dashboard" | "chat"
  onNavigate: (page: "dashboard" | "chat") => void
  versionControl: ReactNode
}) {
  const [section, setSection] = useState<FinalModule>(page === "chat" ? "ai" : "home")
  const [previousPage, setPreviousPage] = useState(page)
  if (previousPage !== page) {
    setPreviousPage(page)
    if (page === "chat") setSection("ai")
    else if (section === "ai") setSection("home")
  }
  const [selections, setSelections] = useState<Partial<Record<FinalModule, string>>>({})
  const [playback, setPlayback] = useState(0)
  const [conversation, setConversation] = useState(0)
  const [activeExpert, setActiveExpert] = useState<ExpertId>("market")
  const [prompt, setPrompt] = useState("我要生成一张鞋子的产品图")
  const [viewport, setViewport] = useState<HTMLDivElement | null>(null)
  const [step, setStep] = useState<number | null>(page === "dashboard" ? 0 : null)
  const guideStep = page === "dashboard" && section === "home" ? step : null
  function switchSection(next: FinalModule) {
    setSection(next)
    if (next === "home") {
      setPlayback((value) => value + 1)
      if (page !== "dashboard") onNavigate("dashboard")
    }
    if (next === "ai" && page !== "chat") onNavigate("chat")
  }
  return (
    <div className="final-viewport" ref={setViewport}>
    <FinalShell
      page={page}
      section={section}
      selections={selections}
      onSection={switchSection}
      onShowGuide={() => {
        if (section !== "home" || page !== "dashboard") switchSection("home")
        setStep(0)
      }}
      onSelect={(label) => {
        setSelections((value) => ({ ...value, [section]: label }))
        if (section === "ai" && label === "新聊天") setConversation((value) => value + 1)
      }}
      versionControl={versionControl}
    >
      {page === "chat" ? (
        <V2Conversation key={conversation} prompt={prompt} overlayScroll composerProps={{
          enableUploads: true,
          expertId: activeExpert,
          suggestions: expertPrompts[activeExpert],
          roleControl: <ExpertSelect value={activeExpert} onValueChange={setActiveExpert} />,
        }} />
      ) : (
        <FinalDashboard
          guideStep={guideStep}
          guideViewport={viewport}
          onGuideStep={setStep}
          onGuideClose={() => setStep(null)}
          expertId={activeExpert}
          onExpertChange={setActiveExpert}
          onOpenModule={switchSection}
          playback={playback}
          onSend={(value) => {
            setPrompt(value)
            setConversation((current) => current + 1)
            switchSection("ai")
          }}
        />
      )}
    </FinalShell>
    </div>
  )
}
