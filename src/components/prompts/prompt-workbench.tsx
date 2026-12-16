"use client"

import * as React from "react"
import { ArrowUpRightIcon, RotateCcwIcon, StarIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { CopyButton } from "@/components/copy-button"
import { HighlightedPrompt } from "@/components/prompts/highlighted-prompt"
import {
  extractVariables,
  fillPrompt,
  humanizeVariable,
  promptCategories,
  type Prompt,
} from "@/data/prompts"
import { cn } from "@/lib/utils"

export function PromptWorkbench({
  prompt,
  open,
  onOpenChange,
  favorite,
  onToggleFavorite,
}: {
  prompt: Prompt | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
  favorite: boolean
  onToggleFavorite: () => void
}) {
  const [values, setValues] = React.useState<Record<string, string>>({})
  const [forId, setForId] = React.useState<string | undefined>(prompt?.id)

  // Reset inputs when switching prompts (derived-state pattern, no effect)
  if (prompt?.id !== forId) {
    setForId(prompt?.id)
    setValues({})
  }

  if (!prompt) return null
  const vars = extractVariables(prompt.body)
  const filled = fillPrompt(prompt.body, values)
  const remaining = vars.filter((v) => !values[v]?.trim()).length
  const category = promptCategories.find((c) => c.id === prompt.category)
  const encoded = encodeURIComponent(filled)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] gap-0 overflow-hidden p-0 sm:max-w-4xl">
        <DialogHeader className="border-b p-5 pr-12 sm:p-6 sm:pr-14">
          <div className="flex flex-wrap items-center gap-2">
            {category ? <Badge variant="secondary" className="font-normal">{category.label}</Badge> : null}
            {category ? (
              <span className="text-xs text-muted-foreground">{category.phase} phase</span>
            ) : null}
            {prompt.custom ? <Badge variant="outline" className="font-normal">Studio prompt</Badge> : null}
          </div>
          <DialogTitle className="mt-1 text-xl font-semibold tracking-tight">{prompt.title}</DialogTitle>
          <DialogDescription>
            {vars.length
              ? "Fill in the blanks, then copy the finished prompt into your AI tool of choice."
              : "Copy this prompt into your AI tool of choice."}
          </DialogDescription>
        </DialogHeader>

        <div className="grid max-h-[calc(92dvh-180px)] overflow-y-auto md:grid-cols-[280px_1fr]">
          {vars.length ? (
            <div className="border-b bg-surface p-5 md:border-r md:border-b-0">
              <FieldGroup className="gap-4">
                {vars.map((v) => (
                  <Field key={v} className="gap-1.5">
                    <FieldLabel htmlFor={`var-${v}`} className="text-xs">
                      {humanizeVariable(v)}
                    </FieldLabel>
                    <Input
                      id={`var-${v}`}
                      value={values[v] ?? ""}
                      onChange={(e) => setValues((prev) => ({ ...prev, [v]: e.target.value }))}
                      placeholder={`Enter ${humanizeVariable(v).toLowerCase()}`}
                      className="bg-background"
                    />
                  </Field>
                ))}
              </FieldGroup>
              {Object.keys(values).length ? (
                <Button variant="ghost" size="sm" className="mt-3 -ml-2" onClick={() => setValues({})}>
                  <RotateCcwIcon data-icon="inline-start" />
                  Clear
                </Button>
              ) : null}
            </div>
          ) : null}
          <div className={cn("p-5 sm:p-6", !vars.length && "md:col-span-2")}>
            <HighlightedPrompt body={prompt.body} values={values} className="text-sm leading-relaxed" />
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t bg-card p-4 sm:flex-row sm:items-center sm:px-6">
          <p className="text-xs text-muted-foreground sm:max-w-60">
            {vars.length
              ? remaining
                ? `${remaining} of ${vars.length} blanks left — unfilled ones stay as placeholders.`
                : "All blanks filled. Ready to go."
              : "No blanks in this prompt."}
          </p>
          <div className="flex flex-wrap gap-2 sm:ml-auto sm:shrink-0 sm:justify-end">
            <Button variant="ghost" onClick={onToggleFavorite} aria-pressed={favorite}>
              <StarIcon data-icon="inline-start" className={cn(favorite && "fill-amber-400 text-amber-400")} />
              {favorite ? "Favourited" : "Favourite"}
            </Button>
            <Button asChild variant="outline">
              <a href={`https://claude.ai/new?q=${encoded}`} target="_blank" rel="noreferrer">
                Open in Claude
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={`https://chatgpt.com/?q=${encoded}`} target="_blank" rel="noreferrer">
                Open in ChatGPT
                <ArrowUpRightIcon data-icon="inline-end" />
              </a>
            </Button>
            <CopyButton text={filled} label="Copy prompt" copiedMessage="Prompt copied" />
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
