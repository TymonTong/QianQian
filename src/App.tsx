import { useEffect, useState } from "react"
import { AppShell } from "./components/layout/AppShell"
import { DashboardPage } from "./pages/DashboardPage"
import { ChatPage } from "./pages/ChatPage"

export type Page = "dashboard" | "chat" | "chat2"
const pagePaths: Record<Page, string> = {
  dashboard: "",
  chat: "chat",
  chat2: "chat2",
}
const getPage = (): Page => {
  const path = window.location.pathname
    .slice(import.meta.env.BASE_URL.length)
    .replace(/\/$/, "")
  return path === "chat2" ? "chat2" : path === "chat" ? "chat" : "dashboard"
}

export default function App() {
  const [page, setPage] = useState<Page>(getPage)
  useEffect(() => {
    const onPop = () => setPage(getPage())
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])
  useEffect(() => {
    document.title = `${page === "dashboard" ? "工作台" : page === "chat2" ? "芊芊agent2" : "芊芊agent"} · 芊芊 AI`
  }, [page])
  function navigate(next: Page) {
    window.history.pushState({}, "", import.meta.env.BASE_URL + pagePaths[next])
    setPage(next)
  }
  return (
    <AppShell page={page} onNavigate={navigate}>
      {page === "dashboard" ? (
        <DashboardPage />
      ) : (
        <ChatPage
          key={page}
          variant={page === "chat2" ? "portrait" : "cards"}
        />
      )}
    </AppShell>
  )
}
