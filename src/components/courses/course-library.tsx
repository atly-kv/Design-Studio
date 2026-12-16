"use client"

import * as React from "react"
import useSWR from "swr"
import { GraduationCapIcon, KeyRoundIcon, SearchIcon } from "lucide-react"
import { Input } from "@/components/ui/input"
import { CopyChip, PasswordRow } from "@/components/credentials/credentials-vault"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { courseGroups } from "@/data/courses"

type Cred = { id: string; name: string; category: string | null; username: string | null; hasPassword: boolean }

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) throw new Error("Couldn’t load")
  return (await res.json()) as Cred[]
}

const labelFixes: Record<string, string> = {
  "AI/ML": "AI/ML",
  "TEST/QA": "Test/QA",
  DEVOPS: "DevOps",
  BLOCKCHAIN: "Blockchain",
  "UX-TEAM": "UX Team",
  UX: "UX",
}
/** "FRONTEND" -> "Frontend", "DEVOPS" -> "DevOps", leaves mixed-case labels alone. */
function pretty(label: string) {
  const fix = labelFixes[label.toUpperCase()]
  if (fix) return fix
  if (label !== label.toUpperCase()) return label
  return label.charAt(0) + label.slice(1).toLowerCase()
}

type Course = { key: string; title: string; cred?: Cred }
type Group = { id: string; label: string; courses: Course[] }

export function CourseLibrary() {
  const { data } = useSWR("/api/credentials", fetcher)
  const [q, setQ] = React.useState("")
  const [group, setGroup] = React.useState("all")
  const [open, setOpen] = React.useState<Course | null>(null)

  // Once the courses sheet is imported, the imported rows (with logins) win.
  const all: Group[] = React.useMemo(() => {
    const imported = (data ?? []).filter((c) => c.category?.startsWith("Courses"))
    if (!imported.length) {
      return courseGroups.map((g) => ({
        ...g,
        courses: g.courses.map((t, i) => ({ key: `${g.id}-${i}`, title: t })),
      }))
    }
    const by = new Map<string, Group>()
    for (const c of imported) {
      const label = pretty(c.category!.replace(/^Courses\s*·\s*/, "") || "General")
      const g = by.get(label) ?? { id: label, label, courses: [] }
      g.courses.push({ key: c.id, title: c.name, cred: c })
      by.set(label, g)
    }
    // UX groups first: they matter most to the design team
    const rank = (g: Group) => (g.label === "UX" ? 0 : g.label === "UX Team" ? 1 : 2)
    return [...by.values()].sort((a, b) => rank(a) - rank(b))
  }, [data])

  const needle = q.trim().toLowerCase()
  const groups = all
    .filter((g) => group === "all" || g.id === group)
    .map((g) => ({ ...g, courses: g.courses.filter((c) => c.title.toLowerCase().includes(needle)) }))
    .filter((g) => g.courses.length)
  const total = groups.reduce((n, g) => n + g.courses.length, 0)

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="relative w-full md:w-80">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search courses" className="h-9 rounded-full pl-9" />
        </div>
        <div className="flex flex-wrap gap-2">
          {[{ id: "all", label: "All" }, ...all].map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setGroup(g.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-sm transition-colors",
                group === g.id ? "border-transparent bg-brand text-[#06202d]" : "hover:bg-muted"
              )}
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">{total} courses</p>
      </div>

      {groups.map((g) => (
        <section key={g.id}>
          <h2 className="mb-3 text-lg font-semibold tracking-tight">
            {g.label} <span className="text-sm font-normal text-muted-foreground">{g.courses.length}</span>
          </h2>
          <ul className="grid items-start gap-2 md:grid-cols-2 xl:grid-cols-3">
            {g.courses.map((c) => (
              <li key={c.key} className="rounded-xl border bg-card p-3 text-sm">
                <div className="flex items-start gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                    <GraduationCapIcon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1 pt-1 leading-snug">{c.title}</span>
                  {c.cred ? (
                    <button
                      type="button"
                      aria-label={`Show login for ${c.title}`}
                      onClick={() => setOpen(c)}
                      className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                    >
                      <KeyRoundIcon className="size-4" />
                    </button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Dialog open={Boolean(open)} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="sm:max-w-sm">
          {open?.cred ? (
            <>
              <DialogHeader>
                <DialogTitle className="text-base leading-snug">{open.title}</DialogTitle>
                <DialogDescription>Shared course login</DialogDescription>
              </DialogHeader>
              <dl className="flex flex-col gap-3 rounded-xl bg-surface p-3">
                <div>
                  <dt className="mb-1 text-xs text-muted-foreground">Username</dt>
                  <dd className="flex items-center gap-1">
                    <span className="min-w-0 flex-1 truncate font-mono text-sm">{open.cred.username ?? "—"}</span>
                    {open.cred.username ? <CopyChip value={open.cred.username} label="Username" /> : null}
                  </dd>
                </div>
                <div>
                  <dt className="mb-1 text-xs text-muted-foreground">Password</dt>
                  <dd>{open.cred.hasPassword ? <PasswordRow id={open.cred.id} /> : "—"}</dd>
                </div>
              </dl>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
      {total === 0 ? <p className="py-10 text-center text-muted-foreground">No courses match that search.</p> : null}
    </div>
  )
}
