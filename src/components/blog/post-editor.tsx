"use client"

import * as React from "react"
import { LoaderCircleIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { RichEditor } from "@/components/blog/rich-editor"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { blogCategories, blogLimits, type BlogCategory } from "@/data/blog"
import type { BlogPostItem } from "@/lib/api-types"
import type { NewBlogPost } from "@/lib/data"

type Errors = Partial<Record<"title" | "category" | "summary" | "body", string>>

export function PostEditor({
  open,
  onOpenChange,
  editing,
  onSave,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  editing?: BlogPostItem | null
  onSave: (input: NewBlogPost) => Promise<boolean>
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        <EditorForm editing={editing} onSave={onSave} onClose={() => onOpenChange(false)} />
      </DialogContent>
    </Dialog>
  )
}

function EditorForm({
  editing,
  onSave,
  onClose,
}: {
  editing?: BlogPostItem | null
  onSave: (input: NewBlogPost) => Promise<boolean>
  onClose: () => void
}) {
  const [errors, setErrors] = React.useState<Errors>({})
  const [saving, setSaving] = React.useState(false)
  const [category, setCategory] = React.useState<BlogCategory | "">(editing?.category ?? "")
  const [body, setBody] = React.useState(editing?.body ?? "")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const title = String(data.get("title") ?? "").trim()
    const summary = String(data.get("summary") ?? "").trim()
    const next: Errors = {}
    if (title.length < blogLimits.title.min) next.title = "Give the post a title (at least 5 characters)."
    if (!category) next.category = "Pick the closest category."
    if (summary.length < blogLimits.summary.min) next.summary = "Add a short summary (at least 20 characters)."
    if (body.trim().length < blogLimits.body.min) next.body = "That’s a bit short. Write at least a few paragraphs."
    setErrors(next)
    if (Object.keys(next).length) return

    setSaving(true)
    const ok = await onSave({ title, category: category as BlogCategory, summary, body: body.trim() })
    setSaving(false)
    if (ok) onClose()
  }

  return (
    <>
        <DialogHeader>
          <DialogTitle>{editing ? "Edit and resubmit" : "Write a blog post"}</DialogTitle>
          <DialogDescription>
            A studio reviewer reads every post before it goes live. You’ll see their decision under
            “My posts”.
          </DialogDescription>
        </DialogHeader>
        <form id="post-form" onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-5">
            <div className="grid gap-5 sm:grid-cols-[1fr_11rem]">
              <Field data-invalid={Boolean(errors.title)}>
                <FieldLabel htmlFor="b-title">Title</FieldLabel>
                <Input
                  id="b-title"
                  name="title"
                  defaultValue={editing?.title}
                  maxLength={blogLimits.title.max}
                  placeholder="e.g. What I learned shipping a design system"
                  aria-invalid={Boolean(errors.title)}
                />
                {errors.title ? <FieldError>{errors.title}</FieldError> : null}
              </Field>
              <Field data-invalid={Boolean(errors.category)}>
                <FieldLabel htmlFor="b-category">Category</FieldLabel>
                <Select value={category} onValueChange={(v) => setCategory(v as BlogCategory)}>
                  <SelectTrigger id="b-category" className="w-full" aria-invalid={Boolean(errors.category)}>
                    <SelectValue placeholder="Choose one" />
                  </SelectTrigger>
                  <SelectContent>
                    {blogCategories.map((c) => (
                      <SelectItem key={c} value={c}>
                        {c}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category ? <FieldError>{errors.category}</FieldError> : null}
              </Field>
            </div>
            <Field data-invalid={Boolean(errors.summary)}>
              <FieldLabel htmlFor="b-summary">Summary</FieldLabel>
              <Textarea
                id="b-summary"
                name="summary"
                rows={2}
                defaultValue={editing?.summary}
                maxLength={blogLimits.summary.max}
                placeholder="One or two lines that make people want to read it."
                aria-invalid={Boolean(errors.summary)}
              />
              {errors.summary ? <FieldError>{errors.summary}</FieldError> : null}
            </Field>
            <Field data-invalid={Boolean(errors.body)}>
              <FieldLabel htmlFor="b-body">Post</FieldLabel>
              <RichEditor
                id="b-body"
                initialMarkdown={editing?.body}
                onChange={setBody}
                invalid={Boolean(errors.body)}
              />
              {errors.body ? (
                <FieldError>{errors.body}</FieldError>
              ) : (
                <FieldDescription>
                  Use the toolbar to format text. Select words to make them bold, italic or a link.
                </FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" form="post-form" disabled={saving}>
            {saving ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
            {editing ? "Resubmit for review" : "Submit for review"}
          </Button>
        </DialogFooter>
    </>
  )
}
