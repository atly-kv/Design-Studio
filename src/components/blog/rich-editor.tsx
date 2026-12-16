"use client"

import * as React from "react"
import {
  BoldIcon,
  Heading2Icon,
  Heading3Icon,
  ItalicIcon,
  LinkIcon,
  ListIcon,
  ListOrderedIcon,
  QuoteIcon,
  Redo2Icon,
  RemoveFormattingIcon,
  Undo2Icon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { htmlToMarkdown, markdownToHtml, safeUrl } from "@/lib/md-lite"

type Tool = {
  id: string
  label: string
  icon: React.ComponentType<{ className?: string }>
  run: () => void
  state?: () => boolean
}

const block = (tag: string) => () => {
  const current = String(document.queryCommandValue("formatBlock")).toLowerCase().replace(/[<>]/g, "")
  document.execCommand("formatBlock", false, current === tag ? "p" : tag)
}

/**
 * A small Word/email-style editor. Content is edited as rich text and
 * saved as safe markdown (see lib/md-lite), so no HTML is ever stored.
 */
export function RichEditor({
  id,
  initialMarkdown,
  onChange,
  invalid,
  placeholder = "Write your post here…",
}: {
  id?: string
  initialMarkdown?: string
  onChange: (markdown: string) => void
  invalid?: boolean
  placeholder?: string
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const savedRange = React.useRef<Range | null>(null)
  const [active, setActive] = React.useState<Record<string, boolean>>({})
  const [linkOpen, setLinkOpen] = React.useState(false)
  const [url, setUrl] = React.useState("")
  const [empty, setEmpty] = React.useState(!initialMarkdown?.trim())

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    el.innerHTML = initialMarkdown ? markdownToHtml(initialMarkdown) : ""
    document.execCommand("defaultParagraphSeparator", false, "p")
    // initial content only
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const emit = React.useCallback(() => {
    const el = ref.current
    if (!el) return
    setEmpty(!el.textContent?.trim())
    onChange(htmlToMarkdown(el))
  }, [onChange])

  const refreshState = React.useCallback(() => {
    const el = ref.current
    const sel = window.getSelection()
    if (!el || !sel?.anchorNode || !el.contains(sel.anchorNode)) return
    const fb = String(document.queryCommandValue("formatBlock")).toLowerCase().replace(/[<>]/g, "")
    setActive({
      bold: document.queryCommandState("bold"),
      italic: document.queryCommandState("italic"),
      ul: document.queryCommandState("insertUnorderedList"),
      ol: document.queryCommandState("insertOrderedList"),
      h2: fb === "h2",
      h3: fb === "h3",
      quote: fb === "blockquote",
    })
  }, [])

  React.useEffect(() => {
    document.addEventListener("selectionchange", refreshState)
    return () => document.removeEventListener("selectionchange", refreshState)
  }, [refreshState])

  function run(fn: () => void) {
    ref.current?.focus()
    fn()
    emit()
    refreshState()
  }

  const tools: (Tool | "sep")[] = [
    { id: "bold", label: "Bold (⌘B)", icon: BoldIcon, run: () => document.execCommand("bold") },
    { id: "italic", label: "Italic (⌘I)", icon: ItalicIcon, run: () => document.execCommand("italic") },
    "sep",
    { id: "h2", label: "Heading", icon: Heading2Icon, run: block("h2") },
    { id: "h3", label: "Subheading", icon: Heading3Icon, run: block("h3") },
    "sep",
    { id: "ul", label: "Bulleted list", icon: ListIcon, run: () => document.execCommand("insertUnorderedList") },
    { id: "ol", label: "Numbered list", icon: ListOrderedIcon, run: () => document.execCommand("insertOrderedList") },
    { id: "quote", label: "Quote", icon: QuoteIcon, run: block("blockquote") },
  ]

  function openLink() {
    const sel = window.getSelection()
    if (sel && sel.rangeCount && ref.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange()
    }
    setUrl("https://")
    setLinkOpen(true)
  }

  function applyLink() {
    const href = safeUrl(url)
    setLinkOpen(false)
    if (!href) return
    ref.current?.focus()
    const sel = window.getSelection()
    if (savedRange.current && sel) {
      sel.removeAllRanges()
      sel.addRange(savedRange.current)
    }
    if (sel && sel.isCollapsed) document.execCommand("insertHTML", false, `<a href="${href}">${href}</a>`)
    else document.execCommand("createLink", false, href)
    emit()
  }

  return (
    <div
      className={cn(
        "overflow-hidden rounded-lg border bg-background focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50",
        invalid && "border-destructive ring-3 ring-destructive/20"
      )}
    >
      <div className="flex flex-wrap items-center gap-0.5 border-b bg-surface px-1.5 py-1" role="toolbar" aria-label="Formatting">
        {tools.map((t, i) =>
          t === "sep" ? (
            <span key={i} className="mx-1 h-5 w-px bg-border" />
          ) : (
            <Button
              key={t.id}
              type="button"
              variant="ghost"
              size="icon"
              title={t.label}
              aria-label={t.label}
              aria-pressed={Boolean(active[t.id])}
              // keep the selection in the editor
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => run(t.run)}
              className={cn("size-7", active[t.id] && "bg-brand/25 text-foreground hover:bg-brand/30")}
            >
              <t.icon className="size-4" />
            </Button>
          )
        )}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          title="Add link"
          aria-label="Add link"
          onMouseDown={(e) => e.preventDefault()}
          onClick={openLink}
          className="size-7"
        >
          <LinkIcon className="size-4" />
        </Button>
        <span className="mx-1 h-5 w-px bg-border" />
        <Button type="button" variant="ghost" size="icon" title="Undo" aria-label="Undo" className="size-7"
          onMouseDown={(e) => e.preventDefault()} onClick={() => run(() => document.execCommand("undo"))}>
          <Undo2Icon className="size-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" title="Redo" aria-label="Redo" className="size-7"
          onMouseDown={(e) => e.preventDefault()} onClick={() => run(() => document.execCommand("redo"))}>
          <Redo2Icon className="size-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" title="Clear formatting" aria-label="Clear formatting" className="size-7"
          onMouseDown={(e) => e.preventDefault()} onClick={() => run(() => { document.execCommand("removeFormat"); document.execCommand("formatBlock", false, "p") })}>
          <RemoveFormattingIcon className="size-4" />
        </Button>
      </div>

      {linkOpen ? (
        <div className="flex items-center gap-2 border-b bg-accent/40 px-2 py-1.5">
          <Input
            autoFocus
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault()
                applyLink()
              }
              if (e.key === "Escape") setLinkOpen(false)
            }}
            placeholder="https://example.com"
            aria-label="Link address"
            className="h-8"
          />
          <Button type="button" size="sm" onClick={applyLink}>Apply</Button>
          <Button type="button" size="sm" variant="ghost" onClick={() => setLinkOpen(false)}>Cancel</Button>
        </div>
      ) : null}

      <div className="relative">
        {empty ? (
          <p className="pointer-events-none absolute top-3 left-3.5 text-sm text-muted-foreground">{placeholder}</p>
        ) : null}
        <div
          ref={ref}
          id={id}
          role="textbox"
          aria-multiline="true"
          aria-invalid={invalid}
          contentEditable
          suppressContentEditableWarning
          onInput={emit}
          onBlur={emit}
          onPaste={(e) => {
            // paste as plain text so no foreign HTML sneaks in
            e.preventDefault()
            document.execCommand("insertText", false, e.clipboardData.getData("text/plain"))
          }}
          className={cn(
            "min-h-64 max-h-[50dvh] overflow-y-auto px-3.5 py-3 text-[15px] leading-7 outline-none",
            "[&_p]:my-2 [&_h2]:mt-4 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-semibold [&_h3]:mt-3 [&_h3]:mb-1.5 [&_h3]:text-base [&_h3]:font-semibold",
            "[&_ul]:my-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:my-2 [&_ol]:list-decimal [&_ol]:pl-5",
            "[&_blockquote]:my-2 [&_blockquote]:border-l-2 [&_blockquote]:border-brand [&_blockquote]:pl-4 [&_blockquote]:text-muted-foreground [&_blockquote]:italic",
            "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4"
          )}
        />
      </div>
    </div>
  )
}
