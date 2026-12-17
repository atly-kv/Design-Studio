"use client"

import * as React from "react"
import useSWR from "swr"
import { toast } from "sonner"
import {
  CheckIcon,
  CopyIcon,
  EyeIcon,
  EyeOffIcon,
  ExternalLinkIcon,
  LoaderCircleIcon,
  LockKeyholeIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
  UploadIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Skeleton } from "@/components/ui/skeleton"
import { useMe } from "@/lib/data"
import { parseCsv, parseSections } from "@/lib/csv"

type Item = {
  id: string
  name: string
  category: string | null
  url: string | null
  username: string | null
  plan: string | null
  notes: string | null
  hasPassword: boolean
}

type Draft = {
  name: string
  category: string
  url: string
  username: string
  password: string
  plan: string
  notes: string
}

const empty: Draft = { name: "", category: "", url: "", username: "", password: "", plan: "", notes: "" }

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Couldn’t load logins")
  return (await res.json()) as Item[]
}

function domainOf(url: string | null) {
  if (!url) return null
  try {
    return new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`).hostname
  } catch {
    return null
  }
}

function hrefOf(url: string | null) {
  const d = domainOf(url)
  return d ? (/^https?:\/\//i.test(url!) ? url! : `https://${url}`) : null
}

/** Official marks kept locally, for tools whose favicon is missing or poor. */
const localLogos: [RegExp, string][] = [
  [/behance/i, "/logos/behance.svg"],
  [/pitch/i, "/logos/pitch.png"],
  [/claude/i, "/logos/claude-color.svg"],
  [/chat ?gpt|openai/i, "/logos/openai.svg"],
  [/midjourney/i, "/logos/midjourney.png"],
]

function Logo({ item }: { item: Item }) {
  const [failed, setFailed] = React.useState(false)
  const domain = domainOf(item.url)
  const local = localLogos.find(([re]) => re.test(item.name))?.[1]
  return (
    <span className="flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-white">
      {(local || domain) && !failed ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={local ?? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain!)}&sz=128`}
          alt=""
          className="size-7 object-contain"
          onError={() => setFailed(true)}
        />
      ) : (
        <span className="text-base font-semibold text-[#06202d]">{item.name.charAt(0).toUpperCase()}</span>
      )}
    </span>
  )
}

export function GoogleG({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/>
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"/>
      <path fill="#FBBC05" d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"/>
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/>
    </svg>
  )
}

const usesGoogle = (n: string | null) => /gmail id|google id/i.test(n ?? "")
const cleanNotes = (n: string | null) =>
  (n ?? "")
    .split(" · ")
    .filter((x) => !/gmail id|google id|^account:/i.test(x.trim()))
    .join(" · ")

export function CopyChip({ value, label }: { value: string | (() => Promise<string>); label: string }) {
  const [done, setDone] = React.useState(false)
  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      aria-label={`Copy ${label}`}
      title={`Copy ${label}`}
      className="size-7"
      onClick={async () => {
        try {
          const text = typeof value === "string" ? value : await value()
          await navigator.clipboard.writeText(text)
          setDone(true)
          toast.success(`${label} copied`)
          window.setTimeout(() => setDone(false), 1500)
        } catch {
          toast.error(`Couldn’t copy ${label.toLowerCase()}`)
        }
      }}
    >
      {done ? <CheckIcon className="size-3.5 text-emerald-600" /> : <CopyIcon className="size-3.5" />}
    </Button>
  )
}

export function PasswordRow({ id }: { id: string }) {
  const [shown, setShown] = React.useState<string | null>(null)
  const [loading, setLoading] = React.useState(false)
  const timer = React.useRef<number | undefined>(undefined)

  const reveal = React.useCallback(async () => {
    const res = await fetch(`/api/credentials/${id}/reveal`, { cache: "no-store" })
    if (!res.ok) throw new Error("reveal failed")
    return ((await res.json()) as { password: string }).password
  }, [id])

  React.useEffect(() => () => window.clearTimeout(timer.current), [])

  // Shown by default; the eye hides it again.
  React.useEffect(() => {
    let live = true
    reveal()
      .then((p) => live && setShown(p))
      .catch(() => {})
    return () => {
      live = false
    }
  }, [reveal])

  async function toggle() {
    if (shown !== null) {
      setShown(null)
      return
    }
    setLoading(true)
    try {
      setShown(await reveal())
    } catch {
      toast.error("Couldn’t show the password.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex items-center gap-1">
      <span className="min-w-0 flex-1 truncate font-mono text-sm">{shown ?? "••••••••••"}</span>
      <Button
        type="button"
        variant="ghost"
        size="icon"
        className="size-7"
        aria-label={shown !== null ? "Hide password" : "Show password"}
        onClick={toggle}
      >
        {loading ? (
          <LoaderCircleIcon className="size-3.5 animate-spin" />
        ) : shown !== null ? (
          <EyeOffIcon className="size-3.5" />
        ) : (
          <EyeIcon className="size-3.5" />
        )}
      </Button>
      <CopyChip value={reveal} label="Password" />
    </div>
  )
}

export function CredentialDialog({
  open,
  onOpenChange,
  editing,
  onSaved,
  course,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  editing: Item | null
  onSaved: () => void
  /** Wording and defaults for a course login instead of a software one. */
  course?: boolean
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        {open ? <CredentialForm editing={editing} onSaved={onSaved} onClose={() => onOpenChange(false)} course={course} /> : null}
      </DialogContent>
    </Dialog>
  )
}

function CredentialForm({
  editing,
  onSaved,
  onClose,
  course,
}: {
  editing: Item | null
  onSaved: () => void
  onClose: () => void
  course?: boolean
}) {
  const [draft, setDraft] = React.useState<Draft>(
    editing
      ? {
          name: editing.name,
          category: editing.category ?? "",
          url: editing.url ?? "",
          username: editing.username ?? "",
          password: "",
          plan: editing.plan ?? "",
          notes: editing.notes ?? "",
        }
      : course
        ? { ...empty, category: "Courses · ", url: "udemy.com" }
        : empty
  )
  const [saving, setSaving] = React.useState(false)
  const set = (k: keyof Draft) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDraft((d) => ({ ...d, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!draft.name.trim()) return toast.error("Give it a name.")
    setSaving(true)
    const res = await fetch(editing ? `/api/credentials/${editing.id}` : "/api/credentials", {
      method: editing ? "PATCH" : "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(draft),
    })
    setSaving(false)
    if (!res.ok) {
      const { error } = (await res.json().catch(() => ({}))) as { error?: string }
      return toast.error(error ?? "Couldn’t save that.")
    }
    toast.success(editing ? (course ? "Course updated" : "Login updated") : course ? "Course added" : "Login added")
    onSaved()
    onClose()
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{editing ? `Edit ${editing.name}` : course ? "Add a course" : "Add a software login"}</DialogTitle>
        <DialogDescription>The password is encrypted before it’s stored.</DialogDescription>
      </DialogHeader>
      <form id="cred-form" onSubmit={submit}>
        <FieldGroup className="gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="c-name">{course ? "Course" : "Software"}</FieldLabel>
              <Input id="c-name" value={draft.name} onChange={set("name")} placeholder="Figma" />
            </Field>
            <Field>
              <FieldLabel htmlFor="c-url">Website</FieldLabel>
              <Input id="c-url" value={draft.url} onChange={set("url")} placeholder="figma.com" />
            </Field>
            <Field>
              <FieldLabel htmlFor="c-user">Username or email</FieldLabel>
              <Input id="c-user" value={draft.username} onChange={set("username")} autoComplete="off" />
            </Field>
            <Field>
              <FieldLabel htmlFor="c-pass">Password</FieldLabel>
              <Input
                id="c-pass"
                type="password"
                value={draft.password}
                onChange={set("password")}
                autoComplete="new-password"
                placeholder={editing?.hasPassword ? "Leave blank to keep current" : ""}
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="c-plan">Plan</FieldLabel>
              <Input id="c-plan" value={draft.plan} onChange={set("plan")} placeholder="Team, 5 seats" />
            </Field>
            <Field>
              <FieldLabel htmlFor="c-cat">Category</FieldLabel>
              <Input id="c-cat" value={draft.category} onChange={set("category")} placeholder={course ? "Courses · UX" : "Design, AI, Motion…"} />
            </Field>
          </div>
          <Field>
            <FieldLabel htmlFor="c-notes">Notes</FieldLabel>
            <Textarea id="c-notes" rows={2} value={draft.notes} onChange={set("notes")} />
          </Field>
        </FieldGroup>
      </form>
      <DialogFooter>
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit" form="cred-form" disabled={saving}>
          {saving ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
          Save
        </Button>
      </DialogFooter>
    </>
  )
}

function ImportDialog({
  open,
  onOpenChange,
  onDone,
}: {
  open: boolean
  onOpenChange: (o: boolean) => void
  onDone: () => void
}) {
  const [rows, setRows] = React.useState<Draft[] | null>(null)
  const [busy, setBusy] = React.useState(false)
  const [asCourses, setAsCourses] = React.useState(false)

  async function onFile(file: File | undefined) {
    if (!file) return
    const { header, map, rows: body } = parseSections(parseCsv(await file.text()))
    if (!header || map.name === undefined) {
      return toast.error("Couldn’t find a “Software” or “Course” column in the header row.")
    }
    const cell = (r: string[], k: keyof typeof map) => (map[k] === undefined ? "" : (r[map[k]!] ?? "").trim())
    const parsed = body
      .map(({ cells: r, section }) => ({
        name: cell(r, "name"),
        category: asCourses
          ? `Courses · ${section || "General"}`
          : cell(r, "category") || section,
        url: asCourses ? "udemy.com" : cell(r, "url"),
        username: cell(r, "username"),
        password: cell(r, "password"),
        plan: cell(r, "plan"),
        notes: cell(r, "notes"),
      }))
      .filter((r) => r.name && (r.username || r.password))
    if (!parsed.length) return toast.error("No rows with a software name were found.")
    setRows(parsed)
  }

  async function run() {
    if (!rows) return
    setBusy(true)
    const res = await fetch("/api/credentials/import", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ rows }),
    })
    setBusy(false)
    if (!res.ok) {
      const { error } = (await res.json().catch(() => ({}))) as { error?: string }
      return toast.error(error ?? "Import failed.")
    }
    toast.success(`${rows.length} logins imported`)
    setRows(null)
    onDone()
    onOpenChange(false)
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        if (!o) setRows(null)
        onOpenChange(o)
      }}
    >
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Import from a spreadsheet</DialogTitle>
          <DialogDescription>
            In Google Sheets choose File, Download, Comma-separated values (.csv), then upload it here.
            The first row should have headers like Software, URL, Username and Password. Everything is
            encrypted on the server, and the file never leaves your computer except as this upload.
          </DialogDescription>
        </DialogHeader>
        {rows ? (
          <div className="rounded-xl border bg-surface p-4 text-sm">
            <p className="font-medium">{rows.length} logins ready to import</p>
            <p className="mt-1 text-muted-foreground">
              {rows.slice(0, 6).map((r) => r.name).join(", ")}
              {rows.length > 6 ? `, and ${rows.length - 6} more` : ""}
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={asCourses} onChange={(e) => setAsCourses(e.target.checked)} />
              This is the online courses sheet (groups by section, shown on the Courses page)
            </label>
            <Input type="file" accept=".csv,text/csv" onChange={(e) => onFile(e.target.files?.[0])} />
          </div>
        )}
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button disabled={!rows || busy} onClick={run}>
            {busy ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
            Import
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export function CredentialsVault() {
  const { me } = useMe()
  const { data, mutate, isLoading } = useSWR("/api/credentials", fetcher)
  const [q, setQ] = React.useState("")
  const [editing, setEditing] = React.useState<Item | null>(null)
  const [formOpen, setFormOpen] = React.useState(false)
  const [importOpen, setImportOpen] = React.useState(false)
  const isAdmin = Boolean(me?.isAdmin)

  const software = (data ?? []).filter((i) => !i.category?.startsWith("Courses"))
  // shared mailboxes first, then everything else A to Z
  const rank = (i: Item) => (i.category === "Email accounts" ? 0 : 1)
  const items = software
    .filter((i) => `${i.name} ${i.category ?? ""} ${i.username ?? ""}`.toLowerCase().includes(q.trim().toLowerCase()))
    .sort((a, b) => rank(a) - rank(b))

  async function remove(item: Item) {
    if (!window.confirm(`Remove the ${item.name} login? This can’t be undone.`)) return
    const res = await fetch(`/api/credentials/${item.id}`, { method: "DELETE" })
    if (!res.ok) return toast.error("Couldn’t remove that.")
    toast.success("Login removed")
    mutate()
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative w-full md:w-72">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search software"
            className="h-9 rounded-full pl-9"
          />
        </div>
        {isAdmin ? (
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => setImportOpen(true)}>
              <UploadIcon data-icon="inline-start" />
              Import CSV
            </Button>
            <Button
              onClick={() => {
                setEditing(null)
                setFormOpen(true)
              }}
            >
              <PlusIcon data-icon="inline-start" />
              Add login
            </Button>
          </div>
        ) : null}
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed py-16 text-center">
          <span className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
            <LockKeyholeIcon className="size-5" />
          </span>
          <p className="font-medium">{software.length ? "Nothing matches that search" : "No logins yet"}</p>
          <p className="max-w-sm text-sm text-muted-foreground">
            {software.length
              ? "Try a different name."
              : isAdmin
                ? "Import your spreadsheet as a CSV, or add logins one by one."
                : "A studio admin hasn’t added any yet."}
          </p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <article key={item.id} className="reveal flex flex-col gap-4 rounded-2xl border bg-card p-5">
              <div className="flex items-start gap-3">
                <Logo item={item} />
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold tracking-tight">{item.name}</h3>
                  <p className="truncate text-xs text-muted-foreground">
                    {[item.category, item.plan].filter(Boolean).join(" · ") || "Software login"}
                  </p>
                </div>
                {hrefOf(item.url) ? (
                  <a
                    href={hrefOf(item.url)!}
                    target="_blank"
                    rel="noreferrer noopener"
                    aria-label={`Open ${item.name}`}
                    className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                  >
                    <ExternalLinkIcon className="size-4" />
                  </a>
                ) : null}
              </div>

              <dl className="flex flex-col gap-2 rounded-xl bg-surface p-3 text-sm">
                <div className="flex items-center gap-2">
                  <dt className="w-16 shrink-0 text-xs text-muted-foreground">Username</dt>
                  <dd className="flex min-w-0 flex-1 items-center gap-1">
                    <span className="min-w-0 flex-1 truncate font-mono text-sm">{item.username ?? "—"}</span>
                    {item.username ? <CopyChip value={item.username} label="Username" /> : null}
                  </dd>
                </div>
                <div className="flex items-center gap-2">
                  <dt className="w-16 shrink-0 text-xs text-muted-foreground">Password</dt>
                  <dd className="min-w-0 flex-1">
                    {item.hasPassword ? <PasswordRow id={item.id} /> : <span className="text-sm">—</span>}
                  </dd>
                </div>
              </dl>

              {usesGoogle(item.notes) ? (
                <p className="flex items-center gap-2 text-xs text-muted-foreground">
                  <GoogleG className="size-4" />
                  Signs in with Google. Username and password are the Gmail ID.
                </p>
              ) : null}
              {cleanNotes(item.notes) ? (
                <p className="text-xs leading-relaxed text-muted-foreground">{cleanNotes(item.notes)}</p>
              ) : null}

              {isAdmin ? (
                <div className="mt-auto flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setEditing(item)
                      setFormOpen(true)
                    }}
                  >
                    <PencilIcon data-icon="inline-start" />
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" className="text-destructive" onClick={() => remove(item)}>
                    <Trash2Icon data-icon="inline-start" />
                    Remove
                  </Button>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      )}

      <CredentialDialog open={formOpen} onOpenChange={setFormOpen} editing={editing} onSaved={() => mutate()} />
      <ImportDialog open={importOpen} onOpenChange={setImportOpen} onDone={() => mutate()} />
    </div>
  )
}
