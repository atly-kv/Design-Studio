"use client"

import * as React from "react"
import { LoaderCircleIcon, PlusIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { extractVariables, promptCategories, type PromptCategoryId } from "@/data/prompts"
import type { NewPrompt } from "@/lib/data"
import { limits } from "@/lib/api-types"

type Errors = Partial<Record<"title" | "category" | "body", string>>

export function AddPromptDialog({
  defaultCategory,
  onCreate,
}: {
  defaultCategory?: PromptCategoryId
  onCreate: (p: NewPrompt) => Promise<boolean>
}) {
  const [open, setOpen] = React.useState(false)
  const [category, setCategory] = React.useState<PromptCategoryId | "">(defaultCategory ?? "")
  const [body, setBody] = React.useState("")
  const [errors, setErrors] = React.useState<Errors>({})
  const [submitting, setSubmitting] = React.useState(false)
  const vars = extractVariables(body)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const title = String(data.get("title") ?? "").trim()
    const next: Errors = {}
    if (title.length < limits.promptTitle.min) next.title = "Add a short, descriptive title."
    if (!category) next.category = "Pick the design phase this prompt helps with."
    if (body.trim().length < limits.promptBody.min)
      next.body = "Write the prompt (at least 20 characters)."
    else if (body.trim().length > limits.promptBody.max)
      next.body = "Keep the prompt under 4,000 characters."
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    const ok = await onCreate({ title, category: category as PromptCategoryId, body: body.trim() })
    setSubmitting(false)
    if (!ok) return
    toast.success("Prompt shared with the studio")
    setOpen(false)
    setBody("")
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (o) setCategory(defaultCategory ?? "")
        else setErrors({})
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <PlusIcon data-icon="inline-start" />
          Add a prompt
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-xl">
        <DialogHeader>
          <DialogTitle>Add a prompt</DialogTitle>
          <DialogDescription>
            Found a prompt that works? Share it with the studio. Use {"{{variable}}"} for the parts
            that change.
          </DialogDescription>
        </DialogHeader>
        <form id="add-prompt" onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-5">
            <div className="grid gap-5 sm:grid-cols-[1fr_200px]">
              <Field data-invalid={Boolean(errors.title)}>
                <FieldLabel htmlFor="np-title">Title</FieldLabel>
                <Input id="np-title" name="title" maxLength={limits.promptTitle.max} placeholder="e.g. Onboarding flow audit" aria-invalid={Boolean(errors.title)} />
                {errors.title ? <FieldError>{errors.title}</FieldError> : null}
              </Field>
              <Field data-invalid={Boolean(errors.category)}>
                <FieldLabel htmlFor="np-category">Category</FieldLabel>
                <Select value={category} onValueChange={(v) => setCategory(v as PromptCategoryId)}>
                  <SelectTrigger id="np-category" className="w-full" aria-invalid={Boolean(errors.category)}>
                    <SelectValue placeholder="Choose" />
                  </SelectTrigger>
                  <SelectContent>
                    {promptCategories.map((c) => (
                      <SelectItem key={c.id} value={c.id}>
                        {c.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category ? <FieldError>{errors.category}</FieldError> : null}
              </Field>
            </div>
            <Field data-invalid={Boolean(errors.body)}>
              <FieldLabel htmlFor="np-body">Prompt</FieldLabel>
              <Textarea
                id="np-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                rows={8}
                className="font-mono text-[13px]"
                placeholder={"Act as a senior product designer. Review {{screen}} for {{audience}} and…"}
                aria-invalid={Boolean(errors.body)}
              />
              {errors.body ? (
                <FieldError>{errors.body}</FieldError>
              ) : (
                <FieldDescription>
                  {vars.length
                    ? `Blanks detected: ${vars.join(", ")}`
                    : "Tip: wrap changeable parts in double braces, like {{product}}."}
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" form="add-prompt" disabled={submitting}>
            {submitting ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
            Share prompt
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
