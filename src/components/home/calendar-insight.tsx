"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CalendarDaysIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Tile, TileHeader } from "@/components/tile"
import { useNow } from "@/hooks/use-now"
import { eventTypes, type EventType } from "@/data/calendar"
import { addDays, eventsBetween, occursOn, sameDay, startOfDay, type CalendarEvent } from "@/lib/calendar"
import { cn } from "@/lib/utils"

const dot: Record<EventType, string> = {
  standup: "bg-sky-500",
  meeting: "bg-slate-500",
  session: "bg-violet-500",
  celebration: "bg-rose-500",
  staycation: "bg-emerald-500",
}

const time = (d: Date) => d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
const dow = (d: Date, w: "short" | "long" = "short") => d.toLocaleDateString(undefined, { weekday: w })

type Data = {
  today: Date
  week: Date[]
  events: CalendarEvent[]
  notable: CalendarEvent[]
}

const onDay = (events: CalendarEvent[], d: Date) =>
  events.filter((e) => occursOn(e, d)).sort((a, b) => a.start.getTime() - b.start.getTime())

/* A big date beside the schedule of whichever day is picked */
function BigDate({ d }: { d: Data }) {
  const [picked, setPicked] = React.useState<Date>(d.today)
  const isToday = sameDay(picked, d.today)
  const items = onDay(d.events, picked)
  return (
    <div className="grid items-start gap-6 md:grid-cols-[auto_1fr]">
      <div className="flex items-baseline gap-3 md:flex-col md:items-start md:gap-0">
        <span className="font-mono text-7xl leading-none font-semibold tracking-tight tabular-nums">
          {picked.getDate()}
        </span>
        <span className="text-lg text-muted-foreground">
          {dow(picked, "long")}, {picked.toLocaleDateString(undefined, { month: "short" })}
          {isToday ? " · today" : ""}
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Pick a day" className="flex flex-wrap gap-1.5">
          {d.week.map((day, i) => {
            const active = sameDay(day, picked)
            return (
              <button
                key={i}
                type="button"
                aria-pressed={active}
                onClick={() => setPicked(day)}
                className={cn(
                  "flex min-w-12 flex-col items-center rounded-lg border px-2 py-1 text-xs transition-colors",
                  active
                    ? "border-transparent bg-brand font-semibold text-[#06202d]"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                <span>{dow(day)}</span>
                <span className="font-mono tabular-nums">{day.getDate()}</span>
                {onDay(d.notable, day).length && !active ? (
                  <span className="mt-0.5 size-1 rounded-full bg-violet-500" />
                ) : (
                  <span className="mt-0.5 size-1" />
                )}
              </button>
            )
          })}
        </div>
        <ul className="grid h-[4.5rem] grid-cols-2 gap-2">
          {items.slice(0, 2).map((e) => (
            <li key={e.id} className="flex min-w-0 flex-col justify-center gap-1 rounded-lg bg-muted/50 px-3 py-2 text-sm">
              <span className="flex items-center gap-2">
                <span className={cn("size-2 shrink-0 rounded-full", dot[e.type])} />
                <span className="min-w-0 flex-1 truncate">{e.title}</span>
              </span>
              <span className="pl-4 text-xs text-muted-foreground">{e.allDay ? "All day" : time(e.start)}</span>
            </li>
          ))}
          {!items.length ? (
            <li className="col-span-2 flex items-center rounded-lg border border-dashed px-3 text-sm text-muted-foreground">
              Nothing scheduled. A free day.
            </li>
          ) : null}
        </ul>
        {items.length > 2 ? (
          <p className="-mt-1 text-xs text-muted-foreground">
            +{items.length - 2} more · <Link href="/calendar" className="underline">open calendar</Link>
          </p>
        ) : null}
      </div>
    </div>
  )
}

export function CalendarInsight({ index, className }: { index?: number; className?: string }) {
  const nowMs = useNow()

  if (nowMs === null) {
    return (
      <Tile index={index} className={className}>
        <TileHeader icon={<CalendarDaysIcon />} title="This week at the studio" />
        <Skeleton className="h-8 w-40" />
        <Skeleton className="mt-4 h-24 w-full" />
      </Tile>
    )
  }

  const now = new Date(nowMs)
  const today = startOfDay(now)
  const monday = addDays(today, -((today.getDay() + 6) % 7))
  const week = Array.from({ length: 7 }, (_, i) => addDays(monday, i))
  const events = eventsBetween(monday, addDays(monday, 7))
  const notable = events.filter((e) => e.type !== "standup")
  const data: Data = { today, week, events, notable }
  const counts = eventTypes
    .map((t) => ({ ...t, n: events.filter((e) => e.type === t.id).length }))
    .filter((t) => t.n > 0)

  return (
    <Tile index={index} className={className}>
      <TileHeader
        icon={<CalendarDaysIcon />}
        title="This week at the studio"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/calendar">
              Open calendar
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />

      <BigDate d={data} />

      <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
        {counts.map((t) => (
          <li key={t.id} className="flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", dot[t.id])} />
            {t.label} <span className="font-mono text-foreground tabular-nums">{t.n}</span>
          </li>
        ))}
      </ul>
    </Tile>
  )
}
