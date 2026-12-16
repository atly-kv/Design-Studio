"use client"

import * as React from "react"
import { CheckIcon, CopyIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"

export function CopyButton({
  text,
  label = "Copy",
  copiedMessage = "Copied to clipboard",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "onClick"> & {
  text: string | (() => string)
  label?: string
  copiedMessage?: string
}) {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  return (
    <Button
      {...props}
      onClick={async () => {
        const value = typeof text === "function" ? text() : text
        try {
          await navigator.clipboard.writeText(value)
          setCopied(true)
          toast.success(copiedMessage)
        } catch {
          toast.error("Couldn’t access the clipboard. Select the text and copy manually.")
        }
      }}
    >
      {copied ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}
      {copied ? "Copied" : label}
    </Button>
  )
}
