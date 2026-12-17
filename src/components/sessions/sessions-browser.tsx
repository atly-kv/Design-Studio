"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowUpRightIcon,
  PaperclipIcon,
  PlayCircleIcon,
  SearchIcon,
  SearchXIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { MemberAvatar, personName } from "@/components/member-avatar"
import {
  formatSessionDate,
  sessionTopics,
  sessionsByDateDesc,
  type Session,
  type SessionTopic,
} from "@/data/sessions"
import { getMember } from "@/data/team"
import { cn } from "@/lib/utils"

function SpeakerChip({ person }: { person: string }) {
  const member = getMember(person)
  const inner = (
    <>
      <MemberAvatar person={person} size="sm" />
      <span>{member?.nickname ?? person}</span>
      {!member ? <span className="text-xs text-muted-foreground">(guest)</span> : null}
    </>
  )
  const cls = "flex items-center gap-1.5 rounded-full border bg-background py-0.5 pr-2.5 pl-0.5 text-sm"
  return member ? (
    <Link href={`/team?member=${member.id}`} className={cn(cls, "transition-colors hover:border-primary/40 hover:bg-accent")}>
      {inner}
    </Link>
  ) : (
    <span className={cls}>{inner}</span>
  )
}

function SessionRow({ session, index }: { session: Session; index: number }) {
  const d = formatSessionDate(session.date)
  return (
    <li
      id={session.id}
      className="reveal group/row scroll-mt-24 rounded-2xl border bg-card p-4 transition-colors target:ring-2 target:ring-primary/60 hover:border-primary/40 sm:p-5"
      style={{ "--i": Math.min(index, 10) } as React.CSSProperties}
    >
      <div className="flex gap-4 sm:gap-5">
        <div className="flex w-14 shrink-0 flex-col items-center self-start rounded-xl border bg-muted/40 py-2">
          <span className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">{d.month}</span>
          <span className="font-mono text-2xl leading-tight font-semibold tabular-nums">{d.day}</span>
          <span className="font-mono text-[10px] text-muted-foreground">{d.year}</span>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {session.topics.map((t) => (
              <Badge key={t} variant="secondary" className="font-normal">
                {t}
              </Badge>
            ))}
          </div>
          <h3 className="mt-2 text-lg leading-snug font-semibold tracking-tight">{session.title}</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {session.speakers.map((s) => (
              <SpeakerChip key={s} person={s} />
            ))}
          </div>

          {session.resources.length ? (
            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t pt-3">
              {session.resources.map((r) =>
                r.href ? (
                  <a
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"
                  >
                    {r.label}
                    <ArrowUpRightIcon className="size-3.5" />
                  </a>
                ) : (
                  <Tooltip key={r.label}>
                    <TooltipTrigger asChild>
                      <span className="inline-flex cursor-default items-center gap-1 text-sm text-muted-foreground">
                        <PaperclipIcon className="size-3.5" />
                        {r.label}
                      </span>
                    </TooltipTrigger>
                    <TooltipContent>Attached on the Confluence page</TooltipContent>
                  </Tooltip>
                )
              )}
            </div>
          ) : null}
        </div>

        <div className="hidden shrink-0 sm:block">
          {session.recording ? (
            <Button asChild variant="secondary">
              <a href={session.recording} target="_blank" rel="noreferrer">
                <PlayCircleIcon data-icon="inline-start" />
                View recording
              </a>
            </Button>
          ) : (
            <span className="text-xs text-muted-foreground">No recording</span>
          )}
        </div>
      </div>
      {session.recording ? (
        <Button asChild variant="secondary" className="mt-4 w-full sm:hidden">
          <a href={session.recording} target="_blank" rel="noreferrer">
            <PlayCircleIcon data-icon="inline-start" />
            Watch recording
          </a>
        </Button>
      ) : null}
    </li>
  )
}

export function SessionsBrowser() {
  const [query, setQuery] = React.useState("")
  const [topics, setTopics] = React.useState<SessionTopic[]>([])
  const [recordedOnly, setRecordedOnly] = React.useState(false)

  const q = query.trim().toLowerCase()
  const filtered = sessionsByDateDesc.filter((s) => {
    if (recordedOnly && !s.recording) return false
    if (topics.length && !s.topics.some((t) => topics.includes(t))) return false
    if (!q) return true
    return [s.title, ...s.speakers.map(personName), ...s.topics, ...s.resources.map((r) => r.label)]
      .join(" ")
      .toLowerCase()
      .includes(q)
  })

  // Group by "Month Year"
  const groups: { key: string; items: Session[] }[] = []
  for (const s of filtered) {
    const d = formatSessionDate(s.date)
    const key = `${d.month} ${d.year}`
    const last = groups.at(-1)
    if (last?.key === key) last.items.push(s)
    else groups.push({ key, items: [s] })
  }

  const toggleTopic = (t: SessionTopic) =>
    setTopics((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 rounded-2xl border bg-card p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <InputGroup className="h-9 md:max-w-sm">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search talks, speakers, tools…"
              aria-label="Search sessions"
            />
            {query ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => setQuery("")}>
                  <XIcon />
                </InputGroupButton>
              </InputGroupAddon>
            ) : null}
          </InputGroup>
          <div className="flex items-center gap-2 md:ml-auto">
            <Switch id="recorded-only" checked={recordedOnly} onCheckedChange={setRecordedOnly} />
            <Label htmlFor="recorded-only" className="font-normal">
              With recording only
            </Label>
          </div>
        </div>
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by topic">
          {sessionTopics.map((t) => {
            const on = topics.includes(t)
            return (
              <button
                key={t}
                type="button"
                aria-pressed={on}
                onClick={() => toggleTopic(t)}
                className={cn(
                  "rounded-full border px-3 py-1 text-sm transition-all active:scale-[0.97]",
                  on
                    ? "border-primary bg-primary text-primary-foreground"
                    : "bg-background text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                )}
              >
                {t}
              </button>
            )
          })}
          {topics.length ? (
            <button
              type="button"
              onClick={() => setTopics([])}
              className="px-2 text-sm text-muted-foreground underline-offset-4 hover:underline"
            >
              Clear
            </button>
          ) : null}
        </div>
      </div>

      {groups.length ? (
        <div className="flex flex-col gap-8">
          {groups.map((g) => (
            <section key={g.key}>
              <h3 className="mb-3 flex items-center gap-3 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
                {g.key}
                <span className="h-px flex-1 bg-border" />
                <span className="font-mono tracking-normal">{g.items.length}</span>
              </h3>
              <ol className="flex flex-col gap-3">
                {g.items.map((s) => (
                  <SessionRow key={s.id} session={s} index={filtered.indexOf(s)} />
                ))}
              </ol>
            </section>
          ))}
        </div>
      ) : (
        <Empty className="rounded-2xl border border-dashed py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No sessions match</EmptyTitle>
            <EmptyDescription>
              Nobody has covered that yet — which makes it a great topic to propose.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("")
                setTopics([])
                setRecordedOnly(false)
              }}
            >
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
