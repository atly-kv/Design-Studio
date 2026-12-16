"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowRightIcon,
  CalendarDaysIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ClockIcon,
  MapPinIcon,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"
import { useNow } from "@/hooks/use-now"
import { eventTypes, type EventType } from "@/data/calendar"
import {
  addDays,
  eventsBetween,
  occursOn,
  sameDay,
  startOfDay,
  type CalendarEvent,
} from "@/lib/calendar"
import { timeLabel } from "@/lib/schedule"
import { cn } from "@/lib/utils"

type View = "month" | "week" | "agenda"

const VIEWS: { id: View; label: string }[] = [
  { id: "month", label: "Month" },
  { id: "week", label: "Week" },
  { id: "agenda", label: "Agenda" },
]

/** Colour per event type: chip, dot, and timeline block. */
const TYPE_STYLE: Record<EventType, { chip: string; dot: string; block: string }> = {
  standup: {
    chip: "bg-sky-500/15 text-sky-900 dark:text-sky-100",
    dot: "bg-sky-500",
    block: "border-sky-500 bg-sky-500/15 text-sky-900 dark:text-sky-100",
  },
  meeting: {
    chip: "bg-slate-500/15 text-slate-900 dark:text-slate-100",
    dot: "bg-slate-500",
    block: "border-slate-500 bg-slate-500/15 text-slate-900 dark:text-slate-100",
  },
  session: {
    chip: "bg-violet-500/15 text-violet-900 dark:text-violet-100",
    dot: "bg-violet-500",
    block: "border-violet-500 bg-violet-500/15 text-violet-900 dark:text-violet-100",
  },
  celebration: {
    chip: "bg-rose-500/15 text-rose-900 dark:text-rose-100",
    dot: "bg-rose-500",
    block: "border-rose-500 bg-rose-500/15 text-rose-900 dark:text-rose-100",
  },
  staycation: {
    chip: "bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
    dot: "bg-emerald-500",
    block: "border-emerald-500 bg-emerald-500/15 text-emerald-900 dark:text-emerald-100",
  },
}

const typeLabel = (t: EventType) => eventTypes.find((e) => e.id === t)!.label

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
const DAY_START = 8
const DAY_END = 20
const HOUR_H = 56

function startOfWeek(d: Date) {
  const s = startOfDay(d)
  return addDays(s, -((s.getDay() + 6) % 7))
}

function monthGrid(cursor: Date) {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1)
  const start = startOfWeek(first)
  const last = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0)
  const weeks = Math.ceil(((startOfWeek(last).getTime() - start.getTime()) / 86_400_000 + 7) / 7)
  return { start, days: Array.from({ length: weeks * 7 }, (_, i) => addDays(start, i)) }
}

function formatRange(e: CalendarEvent) {
  const dateOpts: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long" }
  if (e.allDay) {
    const last = addDays(e.end, -1)
    return sameDay(e.start, last)
      ? e.start.toLocaleDateString(undefined, dateOpts)
      : `${e.start.toLocaleDateString(undefined, { day: "numeric", month: "short" })} – ${last.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}`
  }
  return `${e.start.toLocaleDateString(undefined, dateOpts)} · ${timeLabel(e.start)} – ${timeLabel(e.end)}`
}

function EventChip({
  event,
  onSelect,
  day,
}: {
  event: CalendarEvent
  onSelect: (e: CalendarEvent) => void
  day: Date
}) {
  const s = TYPE_STYLE[event.type]
  const continues = event.allDay && !sameDay(event.start, day)
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className={cn(
        "flex w-full items-center gap-1.5 truncate rounded-md px-1.5 py-0.5 text-left text-xs font-medium outline-none transition-colors hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ring",
        s.chip
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", s.dot)} />
      <span className="truncate">{continues ? `↳ ${event.title}` : event.title}</span>
    </button>
  )
}

function MonthView({
  cursor,
  today,
  events,
  onSelect,
  onDay,
}: {
  cursor: Date
  today: Date
  events: CalendarEvent[]
  onSelect: (e: CalendarEvent) => void
  onDay: (d: Date) => void
}) {
  const { days } = monthGrid(cursor)
  return (
    <div className="overflow-hidden rounded-2xl border bg-card">
      <div className="grid grid-cols-7 border-b bg-muted/40 text-xs font-medium text-muted-foreground">
        {WEEKDAYS.map((d) => (
          <div key={d} className="px-2 py-2 text-center sm:text-left">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {days.map((day, i) => {
          const list = events.filter((e) => occursOn(e, day))
          const inMonth = day.getMonth() === cursor.getMonth()
          const isToday = sameDay(day, today)
          const weekend = day.getDay() === 0 || day.getDay() === 6
          const MAX = 3
          return (
            <div
              key={i}
              className={cn(
                "flex min-h-24 flex-col gap-1 border-r border-b p-1.5 last:border-r-0 sm:min-h-32 [&:nth-child(7n)]:border-r-0",
                !inMonth && "bg-muted/30",
                weekend && inMonth && "bg-muted/15"
              )}
            >
              <button
                type="button"
                onClick={() => onDay(day)}
                className={cn(
                  "mx-auto flex size-6 items-center justify-center rounded-full text-xs font-medium outline-none hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring sm:mx-0 sm:ml-0.5",
                  !inMonth && "text-muted-foreground/60",
                  isToday && "bg-primary text-primary-foreground hover:bg-primary"
                )}
                aria-label={day.toLocaleDateString(undefined, { dateStyle: "full" })}
              >
                {day.getDate()}
              </button>
              <div className="hidden flex-col gap-0.5 sm:flex">
                {list.slice(0, MAX).map((e) => (
                  <EventChip key={e.id} event={e} day={day} onSelect={onSelect} />
                ))}
                {list.length > MAX ? (
                  <button
                    type="button"
                    onClick={() => onDay(day)}
                    className="rounded-md px-1.5 py-0.5 text-left text-xs font-medium text-muted-foreground hover:bg-muted"
                  >
                    +{list.length - MAX} more
                  </button>
                ) : null}
              </div>
              <div className="flex flex-wrap justify-center gap-0.5 sm:hidden">
                {list.slice(0, 4).map((e) => (
                  <span key={e.id} className={cn("size-1.5 rounded-full", TYPE_STYLE[e.type].dot)} />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Lay out overlapping timed events side by side. */
function layout(list: CalendarEvent[]) {
  const sorted = [...list].sort((a, b) => a.start.getTime() - b.start.getTime())
  const placed: { e: CalendarEvent; lane: number; lanes: number }[] = []
  let cluster: typeof placed = []
  let clusterEnd = 0
  const flush = () => {
    const lanes = Math.max(1, ...cluster.map((c) => c.lane + 1))
    cluster.forEach((c) => (c.lanes = lanes))
    placed.push(...cluster)
    cluster = []
  }
  for (const e of sorted) {
    if (cluster.length && e.start.getTime() >= clusterEnd) flush()
    const used = new Set(
      cluster.filter((c) => c.e.end.getTime() > e.start.getTime()).map((c) => c.lane)
    )
    let lane = 0
    while (used.has(lane)) lane++
    cluster.push({ e, lane, lanes: 1 })
    clusterEnd = Math.max(clusterEnd, e.end.getTime())
  }
  if (cluster.length) flush()
  return placed
}

function WeekView({
  cursor,
  today,
  now,
  events,
  onSelect,
}: {
  cursor: Date
  today: Date
  now: Date
  events: CalendarEvent[]
  onSelect: (e: CalendarEvent) => void
}) {
  const start = startOfWeek(cursor)
  const days = Array.from({ length: 7 }, (_, i) => addDays(start, i))
  const hours = Array.from({ length: DAY_END - DAY_START }, (_, i) => DAY_START + i)
  const nowMins = now.getHours() * 60 + now.getMinutes()
  const anyAllDay = days.some((d) => events.some((e) => e.allDay && occursOn(e, d)))

  return (
    <div className="overflow-x-auto rounded-2xl border bg-card">
      <div className="min-w-[760px]">
        <div className="grid grid-cols-[3.5rem_repeat(7,1fr)] border-b bg-muted/40">
          <div />
          {days.map((d) => (
            <div key={d.toISOString()} className="px-2 py-2 text-center">
              <p className="text-xs font-medium text-muted-foreground">
                {WEEKDAYS[(d.getDay() + 6) % 7]}
              </p>
              <p
                className={cn(
                  "mx-auto mt-0.5 flex size-8 items-center justify-center rounded-full text-base font-semibold",
                  sameDay(d, today) && "bg-primary text-primary-foreground"
                )}
              >
                {d.getDate()}
              </p>
            </div>
          ))}
        </div>

        {anyAllDay ? (
          <div className="grid grid-cols-[3.5rem_repeat(7,1fr)] border-b">
            <div className="px-1 py-1.5 text-right text-[10px] text-muted-foreground">all-day</div>
            {days.map((d) => (
              <div key={d.toISOString()} className="flex flex-col gap-0.5 border-l p-1">
                {events
                  .filter((e) => e.allDay && occursOn(e, d))
                  .map((e) => (
                    <EventChip key={e.id} event={e} day={d} onSelect={onSelect} />
                  ))}
              </div>
            ))}
          </div>
        ) : null}

        <div className="relative grid grid-cols-[3.5rem_repeat(7,1fr)]">
          <div>
            {hours.map((h) => (
              <div
                key={h}
                style={{ height: HOUR_H }}
                className="pr-2 text-right text-[10px] text-muted-foreground"
              >
                <span className="relative -top-1.5">
                  {h === 12 ? "12 PM" : h > 12 ? `${h - 12} PM` : `${h} AM`}
                </span>
              </div>
            ))}
          </div>
          {days.map((d) => {
            const timed = events.filter((e) => !e.allDay && occursOn(e, d))
            return (
              <div
                key={d.toISOString()}
                className="relative border-l"
                style={{ height: HOUR_H * hours.length }}
              >
                {hours.map((h) => (
                  <div key={h} style={{ height: HOUR_H }} className="border-b border-dashed" />
                ))}
                {sameDay(d, today) && nowMins >= DAY_START * 60 && nowMins <= DAY_END * 60 ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 z-10 flex items-center"
                    style={{ top: ((nowMins - DAY_START * 60) / 60) * HOUR_H }}
                  >
                    <span className="-ml-1 size-2 rounded-full bg-brand-red" />
                    <span className="h-px flex-1 bg-brand-red" />
                  </div>
                ) : null}
                {layout(timed).map(({ e, lane, lanes }) => {
                  const s = e.start.getHours() * 60 + e.start.getMinutes()
                  const mins = (e.end.getTime() - e.start.getTime()) / 60_000
                  const top = ((Math.max(s, DAY_START * 60) - DAY_START * 60) / 60) * HOUR_H
                  const height = Math.max((mins / 60) * HOUR_H, 22)
                  return (
                    <button
                      key={e.id}
                      type="button"
                      onClick={() => onSelect(e)}
                      className={cn(
                        "absolute overflow-hidden rounded-md border-l-[3px] px-1.5 py-0.5 text-left text-xs outline-none hover:brightness-95 focus-visible:ring-2 focus-visible:ring-ring",
                        TYPE_STYLE[e.type].block
                      )}
                      style={{
                        top,
                        height: height - 2,
                        left: `calc(${(lane / lanes) * 100}% + 2px)`,
                        width: `calc(${100 / lanes}% - 4px)`,
                      }}
                    >
                      <p className="truncate font-medium">{e.title}</p>
                      {height > 36 ? (
                        <p className="truncate opacity-70">{timeLabel(e.start)}</p>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function EventRow({ event, onSelect }: { event: CalendarEvent; onSelect: (e: CalendarEvent) => void }) {
  const s = TYPE_STYLE[event.type]
  return (
    <button
      type="button"
      onClick={() => onSelect(event)}
      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left outline-none transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className={cn("h-9 w-1 shrink-0 rounded-full", s.dot)} />
      <span className="w-28 shrink-0 text-sm text-muted-foreground tabular-nums">
        {event.allDay ? "All day" : `${timeLabel(event.start)}`}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-medium">{event.title}</span>
        <span className="block truncate text-xs text-muted-foreground">
          {typeLabel(event.type)}
          {event.location ? ` · ${event.location}` : ""}
        </span>
      </span>
    </button>
  )
}

function AgendaView({
  cursor,
  today,
  events,
  onSelect,
}: {
  cursor: Date
  today: Date
  events: CalendarEvent[]
  onSelect: (e: CalendarEvent) => void
}) {
  const last = new Date(cursor.getFullYear(), cursor.getMonth() + 1, 0).getDate()
  const days = Array.from({ length: last }, (_, i) => new Date(cursor.getFullYear(), cursor.getMonth(), i + 1))
    .map((d) => ({ d, list: events.filter((e) => occursOn(e, d)) }))
    .filter((x) => x.list.length)

  if (!days.length)
    return (
      <div className="rounded-2xl border bg-card p-10 text-center text-sm text-muted-foreground">
        Nothing scheduled this month.
      </div>
    )

  return (
    <div className="divide-y overflow-hidden rounded-2xl border bg-card">
      {days.map(({ d, list }) => (
        <div key={d.toISOString()} className="grid gap-2 p-3 sm:grid-cols-[7rem_1fr] sm:p-4">
          <div className="flex items-baseline gap-2 px-3 sm:block">
            <p
              className={cn(
                "text-2xl font-semibold tracking-tight",
                sameDay(d, today) && "text-primary"
              )}
            >
              {d.getDate()}
            </p>
            <p className="text-xs text-muted-foreground uppercase">
              {d.toLocaleDateString(undefined, { weekday: "short", month: "short" })}
              {sameDay(d, today) ? " · Today" : ""}
            </p>
          </div>
          <div>
            {list.map((e) => (
              <EventRow key={e.id} event={e} onSelect={onSelect} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export function CalendarView() {
  const nowMs = useNow()
  const [view, setView] = React.useState<View>("month")
  const [cursorState, setCursor] = React.useState<Date | null>(null)
  const [hidden, setHidden] = React.useState<Set<EventType>>(new Set())
  const [selected, setSelected] = React.useState<
    { kind: "event"; event: CalendarEvent } | { kind: "day"; day: Date } | null
  >(null)

  if (nowMs === null) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-full rounded-xl" />
        <Skeleton className="h-[560px] w-full rounded-2xl" />
      </div>
    )
  }

  const now = new Date(nowMs)
  const today = startOfDay(now)
  const cursor = cursorState ?? today

  // Range to load for the current view
  let from: Date
  let to: Date
  if (view === "week") {
    from = startOfWeek(cursor)
    to = addDays(from, 7)
  } else {
    const g = monthGrid(cursor)
    from = g.start
    to = addDays(g.start, g.days.length)
  }
  const events = eventsBetween(from, to).filter((e) => !hidden.has(e.type))

  const shift = (dir: -1 | 1) =>
    setCursor(
      view === "week"
        ? addDays(cursor, dir * 7)
        : new Date(cursor.getFullYear(), cursor.getMonth() + dir, 1)
    )

  const title =
    view === "week"
      ? (() => {
          const s = startOfWeek(cursor)
          const e = addDays(s, 6)
          const sameMonth = s.getMonth() === e.getMonth()
          return `${s.toLocaleDateString(undefined, { day: "numeric", month: sameMonth ? undefined : "short" })} – ${e.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" })}`
        })()
      : cursor.toLocaleDateString(undefined, { month: "long", year: "numeric" })

  const toggleType = (t: EventType) =>
    setHidden((prev) => {
      const next = new Set(prev)
      if (next.has(t)) next.delete(t)
      else next.add(t)
      return next
    })

  const dayEvents =
    selected?.kind === "day" ? eventsBetween(selected.day, addDays(selected.day, 1)).filter((e) => !hidden.has(e.type)) : []
  const event = selected?.kind === "event" ? selected.event : null

  return (
    <div>
      <div className="reveal mb-4 flex flex-wrap items-center gap-2">
        <h2 className="mr-2 min-w-40 text-xl font-semibold tracking-tight">{title}</h2>
        <div className="flex items-center gap-1">
          <Button variant="outline" size="icon" onClick={() => shift(-1)} aria-label="Previous">
            <ChevronLeftIcon />
          </Button>
          <Button variant="outline" size="icon" onClick={() => shift(1)} aria-label="Next">
            <ChevronRightIcon />
          </Button>
          <Button variant="outline" onClick={() => setCursor(null)}>
            Today
          </Button>
        </div>
        <div className="ml-auto inline-flex rounded-lg border bg-muted/40 p-0.5" role="tablist">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              role="tab"
              aria-selected={view === v.id}
              onClick={() => setView(v.id)}
              className={cn(
                "rounded-md px-3 py-1 text-sm font-medium text-muted-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                view === v.id && "bg-background text-foreground ring-1 ring-border"
              )}
            >
              {v.label}
            </button>
          ))}
        </div>
      </div>

      <div className="reveal mb-4 flex flex-wrap gap-2" style={{ "--i": 1 } as React.CSSProperties}>
        {eventTypes.map((t) => {
          const off = hidden.has(t.id)
          return (
            <button
              key={t.id}
              type="button"
              aria-pressed={!off}
              onClick={() => toggleType(t.id)}
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                off ? "text-muted-foreground line-through opacity-60" : "bg-card hover:bg-muted/60"
              )}
            >
              <span className={cn("size-2.5 rounded-full", TYPE_STYLE[t.id].dot, off && "opacity-40")} />
              {t.label}
            </button>
          )
        })}
      </div>

      <div className="reveal" style={{ "--i": 2 } as React.CSSProperties}>
        {view === "month" ? (
          <MonthView
            cursor={cursor}
            today={today}
            events={events}
            onSelect={(e) => setSelected({ kind: "event", event: e })}
            onDay={(d) => setSelected({ kind: "day", day: d })}
          />
        ) : view === "week" ? (
          <WeekView
            cursor={cursor}
            today={today}
            now={now}
            events={events}
            onSelect={(e) => setSelected({ kind: "event", event: e })}
          />
        ) : (
          <AgendaView
            cursor={cursor}
            today={today}
            events={events}
            onSelect={(e) => setSelected({ kind: "event", event: e })}
          />
        )}
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="sm:max-w-md">
          {event ? (
            <>
              <DialogHeader>
                <p className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <span className={cn("size-2.5 rounded-full", TYPE_STYLE[event.type].dot)} />
                  {typeLabel(event.type)}
                </p>
                <DialogTitle className="text-xl">{event.title}</DialogTitle>
                <DialogDescription className="sr-only">Event details</DialogDescription>
              </DialogHeader>
              <div className="space-y-3 text-sm">
                <p className="flex items-start gap-2">
                  {event.allDay ? (
                    <CalendarDaysIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  ) : (
                    <ClockIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                  )}
                  {formatRange(event)}
                </p>
                {event.location ? (
                  <p className="flex items-start gap-2">
                    <MapPinIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    {event.location}
                  </p>
                ) : null}
                {event.description ? (
                  <p className="leading-relaxed text-muted-foreground">{event.description}</p>
                ) : null}
                {event.href ? (
                  <Button asChild variant="secondary">
                    <Link href={event.href}>
                      Open session
                      <ArrowRightIcon data-icon="inline-end" />
                    </Link>
                  </Button>
                ) : null}
              </div>
            </>
          ) : selected?.kind === "day" ? (
            <>
              <DialogHeader>
                <DialogTitle>
                  {selected.day.toLocaleDateString(undefined, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                  })}
                </DialogTitle>
                <DialogDescription>
                  {dayEvents.length
                    ? `${dayEvents.length} event${dayEvents.length > 1 ? "s" : ""}`
                    : "Nothing scheduled."}
                </DialogDescription>
              </DialogHeader>
              <div className="-mx-2 max-h-80 overflow-y-auto">
                {dayEvents.map((e) => (
                  <EventRow key={e.id} event={e} onSelect={(ev) => setSelected({ kind: "event", event: ev })} />
                ))}
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  )
}
