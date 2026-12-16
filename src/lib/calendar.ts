import { meetings } from "@/data/studio"
import { sessions } from "@/data/sessions"
import { studioEvents, type EventType } from "@/data/calendar"

export type CalendarEvent = {
  id: string
  title: string
  type: EventType
  start: Date
  end: Date
  allDay: boolean
  location?: string
  description?: string
  href?: string
}

export function parseDate(iso: string, time?: string) {
  const [y, m, d] = iso.split("-").map(Number)
  const [hh, mm] = time ? time.split(":").map(Number) : [0, 0]
  return new Date(y!, m! - 1, d!, hh, mm, 0, 0)
}

export function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

export function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes())
}

export function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

export function dayKey(d: Date) {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`
}

/** All events that touch [from, to), expanding recurring meetings. */
export function eventsBetween(from: Date, to: Date): CalendarEvent[] {
  const out: CalendarEvent[] = []

  for (let day = startOfDay(from); day < to; day = addDays(day, 1)) {
    for (const m of meetings) {
      if (!m.days.includes(day.getDay())) continue
      const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), m.hour, m.minute)
      out.push({
        id: `${m.id}-${dayKey(day)}`,
        title: m.title,
        type: m.id === "standup" ? "standup" : "meeting",
        start,
        end: new Date(start.getTime() + m.durationMinutes * 60_000),
        allDay: false,
        description: m.agenda.join(" · "),
      })
    }
  }

  for (const s of sessions) {
    const start = parseDate(s.date, "15:30")
    out.push({
      id: `session-${s.id}`,
      title: s.title,
      type: "session",
      start,
      end: new Date(start.getTime() + 60 * 60_000),
      allDay: false,
      description: "Up-skilling session",
      href: `/sessions#${s.id}`,
    })
  }

  for (const e of studioEvents) {
    const start = parseDate(e.date, e.time)
    const end = e.time
      ? new Date(start.getTime() + (e.durationMinutes ?? 60) * 60_000)
      : parseDate(e.endDate ?? e.date)
    out.push({
      id: e.id,
      title: e.title,
      type: e.type,
      start,
      end: e.time ? end : addDays(end, 1),
      allDay: !e.time,
      location: e.location,
      description: e.description,
    })
  }

  return out
    .filter((e) => e.start < to && e.end > from)
    .sort((a, b) => Number(b.allDay) - Number(a.allDay) || a.start.getTime() - b.start.getTime())
}

/** Does the event fall on this calendar day? (all-day end is exclusive) */
export function occursOn(e: CalendarEvent, day: Date) {
  const s = startOfDay(day)
  const n = addDays(s, 1)
  return e.start < n && e.end > s
}
