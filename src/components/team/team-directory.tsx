"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  MailIcon,
  PhoneIcon,
  CalendarIcon,
  CoffeeIcon,
  HashIcon,
  MapPinIcon,
  PresentationIcon,
  SearchIcon,
  SearchXIcon,
  SparkleIcon,
  StarIcon,
  TimerIcon,
  XIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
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
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { DisciplineBadge, disciplineSwatch } from "@/components/discipline-badge"
import { disciplines, getMember, initials, team, type Discipline, type TeamMember } from "@/data/team"
import { formatSessionDate, sessionsForSpeaker } from "@/data/sessions"
import { profileFor } from "@/data/profiles"
import { projectById, type StudioProject } from "@/data/projects"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ToolLogo } from "@/components/brand-icons"
import { useMe } from "@/lib/data"
import { cn } from "@/lib/utils"

type Filter = Discipline | "all"

function MemberCard({
  member,
  index,
  isMe,
  onOpen,
}: {
  member: TeamMember
  index: number
  isMe: boolean
  onOpen: () => void
}) {
  const talks = sessionsForSpeaker(member.id).length
  return (
    <button
      type="button"
      onClick={onOpen}
      className="reveal group relative flex flex-col overflow-hidden rounded-2xl border bg-card text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.99]"
      style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
    >
      <div className="relative aspect-[4/3.4] overflow-hidden bg-muted">
        {member.photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={member.photo}
            alt={member.name}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        ) : (
          <div className="bg-dot-grid flex size-full items-center justify-center">
            <span className="text-4xl font-semibold tracking-tight text-muted-foreground">
              {initials(member.name)}
            </span>
          </div>
        )}
        <span
          className={cn(
            "absolute inset-x-0 bottom-0 h-1",
            disciplineSwatch[member.discipline]
          )}
        />
        {isMe ? (
          <Badge className="absolute top-3 left-3">You</Badge>
        ) : null}
        {talks > 0 ? (
          <span className="absolute top-3 right-3 flex items-center gap-1 rounded-full bg-background/85 px-2 py-0.5 text-xs font-medium backdrop-blur">
            <PresentationIcon className="size-3" />
            {talks} talk{talks > 1 ? "s" : ""}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        <p className="font-semibold tracking-tight">{member.nickname}</p>
        <p className="text-xs text-muted-foreground">
          {member.name !== member.nickname ? `${member.name} · ` : ""}
          {member.role}
        </p>
        {member.superpowers.length ? (
          <p className="mt-2 line-clamp-1 text-xs text-foreground/80">
            <span className="text-muted-foreground">Ask me about </span>
            {member.superpowers.map((s) => s.topic.toLowerCase()).join(", ")}
          </p>
        ) : null}
      </div>
    </button>
  )
}

function ProjectDialog({ project, onClose }: { project: StudioProject | null; onClose: () => void }) {
  return (
    <Dialog open={Boolean(project)} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="sm:max-w-lg">
        {project ? (
          <>
            <DialogHeader>
              <div className="flex items-center gap-3">
                <span
                  className="flex size-12 items-center justify-center rounded-xl text-xl font-semibold text-white"
                  style={{ background: project.tint }}
                >
                  {project.name.charAt(0)}
                </span>
                <div>
                  <DialogTitle className="text-xl">{project.name}</DialogTitle>
                  <DialogDescription>{project.tagline}</DialogDescription>
                </div>
              </div>
            </DialogHeader>
            <dl className="grid grid-cols-3 gap-px overflow-hidden rounded-xl border bg-border text-sm">
              {[
                ["Client", project.client],
                ["Status", project.status],
                ["Since", project.since],
              ].map(([k, v]) => (
                <div key={k} className="bg-card p-3">
                  <dt className="text-xs text-muted-foreground">{k}</dt>
                  <dd className="mt-0.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="text-sm leading-relaxed">{project.summary}</p>
            <div>
              <h4 className="mb-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">Design role</h4>
              <p className="text-sm">{project.role}</p>
            </div>
            <div>
              <h4 className="mb-1.5 text-xs font-medium tracking-wider text-muted-foreground uppercase">Highlights</h4>
              <ul className="flex flex-col gap-1.5 text-sm">
                {project.highlights.map((h) => (
                  <li key={h} className="flex gap-2">
                    <SparkleIcon className="mt-0.5 size-4 shrink-0 text-brand-red" />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span key={t} className="flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm">
                  <ToolLogo name={t} className="size-6 rounded-full text-[10px]" />
                  {t}
                </span>
              ))}
            </div>
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function MemberSheet({
  member,
  open,
  onOpenChange,
}: {
  member: TeamMember | undefined
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const talks = member ? sessionsForSpeaker(member.id) : []
  const profile = member ? profileFor(member) : null
  const [project, setProject] = React.useState<StudioProject | null>(null)
  return (
    <>
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full gap-0 overflow-y-auto p-0 data-[side=right]:sm:max-w-lg [&_[data-slot=sheet-close]]:bg-background/85 [&_[data-slot=sheet-close]]:backdrop-blur">
        {member ? (
          <>
            <div className="relative aspect-[16/11] w-full shrink-0 overflow-hidden bg-muted">
              {member.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={member.photo} alt={member.name} className="size-full object-cover" />
              ) : (
                <div className="bg-dot-grid flex size-full items-center justify-center">
                  <span className="text-6xl font-semibold text-muted-foreground">
                    {initials(member.name)}
                  </span>
                </div>
              )}
              <span className={cn("absolute inset-x-0 bottom-0 h-1", disciplineSwatch[member.discipline])} />
            </div>
            <SheetHeader className="px-6 pt-5">
              <div className="flex items-center gap-2">
                <DisciplineBadge discipline={member.discipline} />
              </div>
              <SheetTitle className="mt-2 text-2xl font-semibold tracking-tight">
                {member.nickname}
              </SheetTitle>
              <SheetDescription>
                {member.name !== member.nickname ? `${member.name} · ` : ""}
                {member.role}
              </SheetDescription>
            </SheetHeader>

            <div className="space-y-7 px-6 pt-4 pb-8">
              {member.contactFor?.length ? (
                <div className="rounded-xl border border-primary/20 bg-accent/60 p-3 text-sm">
                  <span className="font-medium">Go-to contact for</span>{" "}
                  <span className="text-muted-foreground">{member.contactFor.join(", ")}</span>
                </div>
              ) : null}

              {profile ? (
                <>
                  <p className="leading-relaxed text-pretty">{profile.bio}</p>

                  <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border bg-border text-sm">
                    {[
                      { icon: MapPinIcon, label: "Based at", value: profile.location },
                      { icon: CalendarIcon, label: "At KV since", value: String(profile.joined) },
                      { icon: HashIcon, label: "Slack", value: profile.slack },
                      { icon: TimerIcon, label: "Focus time", value: profile.focusHours },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="bg-card p-3">
                        <dt className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Icon className="size-3.5" />
                          {label}
                        </dt>
                        <dd className="mt-1 font-medium">{value}</dd>
                      </div>
                    ))}
                  </dl>

                  <section>
                    <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Reach out
                    </h3>
                    <div className="flex flex-col gap-1 rounded-xl border p-1 text-sm">
                      <a href={`mailto:${profile.email}`} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-muted">
                        <MailIcon className="size-4 text-muted-foreground" />
                        {profile.email}
                      </a>
                      <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-muted">
                        <PhoneIcon className="size-4 text-muted-foreground" />
                        {profile.phone}
                      </a>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {profile.socials.map((l) => (
                        <a
                          key={l.label}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium hover:bg-muted"
                        >
                          {l.label}
                          <ArrowUpRightIcon className="size-3 text-muted-foreground" />
                        </a>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Projects at KeyValue
                    </h3>
                    <ul className="flex flex-col gap-2">
                      {profile.workingOn.map((id) => {
                        const p = projectById[id]
                        if (!p) return null
                        return (
                          <li key={id}>
                            <button
                              type="button"
                              onClick={() => setProject(p)}
                              className="flex w-full items-center gap-3 rounded-xl border p-3 text-left hover:bg-muted"
                            >
                              <span
                                className="flex size-9 items-center justify-center rounded-lg text-sm font-semibold text-white"
                                style={{ background: p.tint }}
                              >
                                {p.name.charAt(0)}
                              </span>
                              <span className="min-w-0 flex-1">
                                <span className="block text-sm font-medium">{p.name}</span>
                                <span className="block truncate text-xs text-muted-foreground">{p.tagline}</span>
                              </span>
                              <ChevronRightIcon className="size-4 text-muted-foreground" />
                            </button>
                          </li>
                        )
                      })}
                    </ul>
                  </section>

                  <section>
                    <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                      Daily toolkit
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {profile.tools.map((t) => (
                        <span key={t} className="flex items-center gap-2 rounded-full border py-1 pr-3 pl-1 text-sm">
                          <ToolLogo name={t} className="size-6 rounded-full text-[10px]" />
                          {t}
                        </span>
                      ))}
                    </div>
                  </section>
                </>
              ) : null}

              <section>
                <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                  Ask me about
                </h3>
                {member.superpowers.length ? (
                  <ul className="space-y-3">
                    {member.superpowers.map((s) => (
                      <li key={s.topic} className="flex gap-3">
                        <StarIcon
                          className={cn(
                            "mt-0.5 size-4 shrink-0",
                            s.kind === "work" ? "text-primary" : "text-brand-red"
                          )}
                        />
                        <div>
                          <p className="text-sm font-medium">{s.topic}</p>
                          {s.note ? (
                            <p className="mt-0.5 text-sm text-muted-foreground">{s.note}</p>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-muted-foreground">
                    Superpowers not documented yet. Say hi on Slack and find out.
                  </p>
                )}
              </section>

              {talks.length ? (
                <section>
                  <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Up-skilling sessions
                  </h3>
                  <ul className="divide-y rounded-xl border">
                    {talks.map((t) => {
                      const d = formatSessionDate(t.date)
                      return (
                        <li key={t.id}>
                          <Link
                            href={`/sessions#${t.id}`}
                            onClick={() => onOpenChange(false)}
                            className="flex items-center gap-3 px-3 py-2.5 text-sm hover:bg-muted"
                          >
                            <span className="w-16 shrink-0 font-mono text-xs text-muted-foreground tabular-nums">
                              {d.day} {d.month} {d.year.slice(2)}
                            </span>
                            <span className="flex-1">{t.title}</span>
                          </Link>
                        </li>
                      )
                    })}
                  </ul>
                </section>
              ) : null}

              {profile ? (
                <section className="rounded-2xl bg-surface p-4">
                  <h3 className="mb-3 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                    Off the clock
                  </h3>
                  <ul className="flex flex-col gap-2.5 text-sm">
                    {profile.funFacts.map((f) => (
                      <li key={f} className="flex gap-2.5">
                        <SparkleIcon className="mt-0.5 size-4 shrink-0 text-brand-red" />
                        {f}
                      </li>
                    ))}
                    <li className="flex gap-2.5">
                      <CoffeeIcon className="mt-0.5 size-4 shrink-0 text-[#b5713b]" />
                      {profile.chai}
                    </li>
                  </ul>
                </section>
              ) : null}
            </div>
          </>
        ) : (
          <SheetHeader>
            <SheetTitle>Not found</SheetTitle>
            <SheetDescription>This person isn’t in the directory.</SheetDescription>
          </SheetHeader>
        )}
      </SheetContent>
    </Sheet>
    <ProjectDialog project={project} onClose={() => setProject(null)} />
    </>
  )
}

export function TeamDirectory() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { me } = useMe()
  const [query, setQuery] = React.useState("")
  const [filter, setFilter] = React.useState<Filter>("all")

  const memberId = searchParams.get("member")
  const selected = memberId ? getMember(memberId) : undefined

  const setMember = React.useCallback(
    (id: string | null) => {
      const params = new URLSearchParams(searchParams.toString())
      if (id) params.set("member", id)
      else params.delete("member")
      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  const q = query.trim().toLowerCase()
  const filtered = team.filter((m) => {
    if (filter !== "all" && m.discipline !== filter) return false
    if (!q) return true
    const hay = [m.name, m.nickname, m.role, ...m.superpowers.map((s) => s.topic)]
      .join(" ")
      .toLowerCase()
    return hay.includes(q)
  })

  const counts = team.reduce(
    (acc, m) => ({ ...acc, [m.discipline]: (acc[m.discipline] ?? 0) + 1 }),
    {} as Partial<Record<Discipline, number>>
  )

  return (
    <div>
      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <ToggleGroup
          type="single"
          value={filter}
          onValueChange={(v) => setFilter((v as Filter) || "all")}
          variant="outline"
          size="sm"
          className="flex-wrap justify-start"
          spacing={1}
        >
          <ToggleGroupItem value="all" className="px-3">
            Everyone
            <span className="ml-1 font-mono text-xs text-muted-foreground">{team.length}</span>
          </ToggleGroupItem>
          {(Object.keys(disciplines) as Discipline[])
            .filter((d) => counts[d])
            .map((d) => (
              <ToggleGroupItem key={d} value={d} className="px-3">
                <span className={cn("size-1.5 rounded-full", disciplineSwatch[d])} />
                {disciplines[d].short}
                <span className="ml-1 font-mono text-xs text-muted-foreground">{counts[d]}</span>
              </ToggleGroupItem>
            ))}
        </ToggleGroup>

        <InputGroup className="h-9 w-full lg:w-72">
          <InputGroupAddon>
            <SearchIcon />
          </InputGroupAddon>
          <InputGroupInput
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Name, role or superpower…"
            aria-label="Search the team"
          />
          {query ? (
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => setQuery("")}>
                <XIcon />
              </InputGroupButton>
            </InputGroupAddon>
          ) : null}
        </InputGroup>
      </div>

      {filtered.length ? (
        <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-4">
          {filtered.map((m, i) => (
            <MemberCard
              key={m.id}
              member={m}
              index={i}
              isMe={me?.memberId === m.id}
              onOpen={() => setMember(m.id)}
            />
          ))}
        </div>
      ) : (
        <Empty className="rounded-2xl border border-dashed py-16">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No one matches “{query}”</EmptyTitle>
            <EmptyDescription>
              Try a first name, a role like “motion”, or a superpower like “AI”.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("")
                setFilter("all")
              }}
            >
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      )}

      <MemberSheet
        member={selected}
        open={Boolean(memberId)}
        onOpenChange={(o) => (!o ? setMember(null) : null)}
      />
    </div>
  )
}
