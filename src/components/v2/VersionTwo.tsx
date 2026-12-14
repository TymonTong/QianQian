import { useState, type ReactNode } from "react"
import { V2Shell } from "./V2Shell"
import { V2Dashboard } from "./V2Dashboard"
import { V2Conversation } from "./V2Conversation"
import "@/styles/v2.css"

export default function VersionTwo({
  version,
  page,
  onNavigate,
  versionControl,
}: {
  version: "2" | "3" | "4"
  page: "dashboard" | "chat"
  onNavigate: (page: "dashboard" | "chat") => void
  versionControl: ReactNode
}) {
  const [prompt, setPrompt] = useState("我要生成一张鞋子的产品图")
  const [conversation, setConversation] = useState(0)
  const [dashboardPlayback, setDashboardPlayback] = useState(0)
  return (
    <V2Shell
      key={version}
      version={version}
      page={page}
      onNavigate={(target) => {
        if (target === "dashboard") setDashboardPlayback((value) => value + 1)
        onNavigate(target)
      }}
      versionControl={versionControl}
      onNewChat={() => {
        setPrompt("我要生成一张鞋子的产品图")
        setConversation((value) => value + 1)
      }}
    >
      {page === "dashboard" ? (
        <V2Dashboard
          playback={dashboardPlayback}
          onSend={(message) => {
            setPrompt(message)
            setConversation((value) => value + 1)
            onNavigate("chat")
          }}
        />
      ) : (
        <V2Conversation key={conversation} prompt={prompt} />
      )}
    </V2Shell>
  )
}
