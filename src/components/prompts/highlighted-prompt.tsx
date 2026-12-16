import * as React from "react"
import { humanizeVariable } from "@/data/prompts"
import { cn } from "@/lib/utils"

const VARIABLE = /(\{\{\s*[a-zA-Z0-9_]+\s*\}\})/g
const VARIABLE_EXACT = /^\{\{\s*([a-zA-Z0-9_]+)\s*\}\}$/

/**
 * Render a prompt with its {{variables}} shown as readable blanks.
 * Filled blanks show their value; empty ones show the humanised name.
 */
export function HighlightedPrompt({
  body,
  values = {},
  inline = false,
  className,
}: {
  body: string
  values?: Record<string, string>
  /** Collapse line breaks, for short previews */
  inline?: boolean
  className?: string
}) {
  const text = inline ? body.replace(/\s*\n+\s*/g, " ") : body
  const parts = text.split(VARIABLE)
  const Tag = inline ? "p" : "pre"
  return (
    <Tag className={cn("font-sans", !inline && "whitespace-pre-wrap", className)}>
      {parts.map((part, i) => {
        const m = part.match(VARIABLE_EXACT)
        if (!m) return <React.Fragment key={i}>{part}</React.Fragment>
        const v = values[m[1]!]?.trim()
        return (
          <mark
            key={i}
            className={cn(
              "rounded px-1 py-0.5 box-decoration-clone",
              v
                ? "bg-primary/12 font-medium text-foreground"
                : "bg-amber-200/60 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200"
            )}
          >
            {v || humanizeVariable(m[1]!)}
          </mark>
        )
      })}
    </Tag>
  )
}
