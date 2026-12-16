import { lazy, Suspense, useEffect, useState } from "react"
import { AppShell } from "./components/layout/AppShell"
import { DashboardPage } from "./pages/DashboardPage"
import { ChatPage } from "./pages/ChatPage"
import {
  VersionSelect,
  prototypeVersionLabels,
  type PrototypeVersion,
} from "./components/VersionSelect"
import { Skeleton } from "./components/ui/skeleton"

const FinalPrototype = lazy(() => import("./components/final/FinalPrototype"))
const VersionTwo = lazy(() => import("./components/v2/VersionTwo"))
const getVersion = (): PrototypeVersion => {
  const version = new URLSearchParams(window.location.search).get("version")
  return version === "1" || version === "2" || version === "3" || version === "4" || version === "5" ? version : "5"
}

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
  const [version, setVersion] = useState<PrototypeVersion>(getVersion)
  const [versionVisit, setVersionVisit] = useState(0)
  useEffect(() => {
    const onPop = () => {
      setPage(getPage())
      setVersion(getVersion())
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])
  useEffect(() => {
    document.title = `${page === "dashboard" ? "工作台" : version !== "1" ? "芊芊AI" : page === "chat2" ? "芊芊agent2" : "芊芊agent"} · 芊芊 AI · ${prototypeVersionLabels[version]}`
  }, [page, version])
  function updateAddress(next: Page, nextVersion: PrototypeVersion) {
    const url = new URL(window.location.href)
    url.pathname = import.meta.env.BASE_URL + pagePaths[next]
    if (nextVersion !== "5") url.searchParams.set("version", nextVersion)
    else url.searchParams.delete("version")
    window.history.pushState({}, "", url)
  }
  function navigate(next: Page) {
    updateAddress(next, version)
    setPage(next)
  }
  function changeVersion(next: PrototypeVersion) {
    const target = next === "5" ? "dashboard" : next !== "1" && page === "chat2" ? "chat" : page
    if (target !== page || next !== version) updateAddress(target, next)
    setVersionVisit((visit) => visit + 1)
    setPage(target)
    setVersion(next)
  }
  const versionControl = (
    <VersionSelect value={version} onChange={changeVersion} />
  )
  if (version !== "1")
    return (
      <Suspense
        key={versionVisit}
        fallback={
          <div className="flex h-screen items-center justify-center">
            <div className="w-96 space-y-4">
              <Skeleton className="h-10 w-2/3" />
              <Skeleton className="h-32 w-full" />
            </div>
          </div>
        }
      >
        {version === "5" ? (
          <FinalPrototype
            page={page === "dashboard" ? "dashboard" : "chat"}
            onNavigate={navigate}
            versionControl={versionControl}
          />
        ) : (
          <VersionTwo
            version={version}
            page={page === "dashboard" ? "dashboard" : "chat"}
            onNavigate={navigate}
            versionControl={versionControl}
          />
        )}
      </Suspense>
    )
  return (
    <AppShell key={versionVisit} page={page} onNavigate={navigate} versionControl={versionControl}>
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
