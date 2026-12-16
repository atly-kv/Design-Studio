import type { Meeting } from "@/data/studio"

export type Occurrence = {
  meeting: Meeting
  start: Date
  end: Date
  /** true while the meeting is in progress */
  live: boolean
}

/** Next (or currently running) occurrence of a recurring weekly meeting. */
export function nextOccurrence(meeting: Meeting, now: Date): Occurrence {
  for (let offset = 0; offset < 8; offset++) {
    const day = new Date(now)
    day.setDate(now.getDate() + offset)
    if (!meeting.days.includes(day.getDay())) continue
    const start = new Date(day)
    start.setHours(meeting.hour, meeting.minute, 0, 0)
    const end = new Date(start.getTime() + meeting.durationMinutes * 60_000)
    if (end > now) {
      return { meeting, start, end, live: start <= now }
    }
  }
  // Unreachable for meetings with at least one weekday
  const start = new Date(now)
  return { meeting, start, end: start, live: false }
}

export function upcomingMeetings(meetings: Meeting[], now: Date) {
  return meetings
    .map((m) => nextOccurrence(m, now))
    .sort((a, b) => a.start.getTime() - b.start.getTime())
}

export function relativeTime(target: Date, now: Date) {
  const diff = target.getTime() - now.getTime()
  const mins = Math.round(diff / 60_000)
  if (mins <= 0) return "now"
  if (mins < 60) return `in ${mins} min`
  const hours = Math.floor(mins / 60)
  const rem = mins % 60
  if (hours < 24) return rem ? `in ${hours}h ${rem}m` : `in ${hours}h`
  const days = Math.round(hours / 24)
  return days === 1 ? "tomorrow" : `in ${days} days`
}

export function dayLabel(target: Date, now: Date) {
  const a = new Date(target)
  a.setHours(0, 0, 0, 0)
  const b = new Date(now)
  b.setHours(0, 0, 0, 0)
  const days = Math.round((a.getTime() - b.getTime()) / 86_400_000)
  if (days === 0) return "Today"
  if (days === 1) return "Tomorrow"
  return target.toLocaleDateString(undefined, { weekday: "long" })
}

export function timeLabel(d: Date) {
  return d.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
}

export function greeting(now: Date) {
  const h = now.getHours()
  if (h < 5) return "Burning the midnight oil"
  if (h < 12) return "Good morning"
  if (h < 17) return "Good afternoon"
  return "Good evening"
}

/** "just now", "12 min ago", "3h ago", "4 days ago", then a short date. */
export function timeAgo(then: number, now: number) {
  const mins = Math.floor((now - then) / 60_000)
  if (mins < 1) return "just now"
  if (mins < 60) return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.floor(hours / 24)
  if (days < 7) return days === 1 ? "yesterday" : `${days} days ago`
  return new Date(then).toLocaleDateString(undefined, { day: "numeric", month: "short" })
}
