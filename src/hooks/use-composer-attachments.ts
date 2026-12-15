import { useEffect, useRef, useState } from "react"

export type ComposerAttachment = { id: string; file: File; preview?: string }

export function useComposerAttachments() {
  const [attachments, setAttachments] = useState<ComposerAttachment[]>([])
  const previews = useRef(new Map<string, string>())
  useEffect(() => {
    const urls = previews.current
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url))
      urls.clear()
    }
  }, [])
  function addFiles(files: File[]) {
    const items = files.map((file) => {
      const id = crypto.randomUUID()
      const preview = /^(image|video)\//.test(file.type)
        ? URL.createObjectURL(file)
        : undefined
      if (preview) previews.current.set(id, preview)
      return { id, file, preview }
    })
    setAttachments((current) => [...current, ...items])
  }
  function removeFile(id: string) {
    const preview = previews.current.get(id)
    if (preview) URL.revokeObjectURL(preview)
    previews.current.delete(id)
    setAttachments((current) => current.filter((item) => item.id !== id))
  }
  function clearFiles() {
    previews.current.forEach((url) => URL.revokeObjectURL(url))
    previews.current.clear()
    setAttachments([])
  }
  return { attachments, addFiles, removeFile, clearFiles }
}
