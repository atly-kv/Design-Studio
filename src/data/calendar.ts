export type EventType = "standup" | "meeting" | "session" | "celebration" | "staycation"

export const eventTypes: { id: EventType; label: string }[] = [
  { id: "standup", label: "Stand-ups" },
  { id: "meeting", label: "Meetings" },
  { id: "session", label: "Up-skilling sessions" },
  { id: "celebration", label: "Celebrations" },
  { id: "staycation", label: "Staycations & trips" },
]

export type StudioEvent = {
  id: string
  title: string
  type: EventType
  /** yyyy-mm-dd (first day) */
  date: string
  /** yyyy-mm-dd, for multi-day events (inclusive) */
  endDate?: string
  /** 24h "HH:MM". Leave out for an all-day event. */
  time?: string
  durationMinutes?: number
  location?: string
  description?: string
}

/**
 * One-off studio events: celebrations, staycations, team lunches and so on.
 * Add or edit entries here and the calendar updates.
 * Stand-ups, the weekly meeting and up-skilling sessions come from
 * `studio.ts` and `sessions.ts`, so they don't need to be repeated.
 *
 * The entries below are placeholders: swap in the real dates.
 */
export const studioEvents: StudioEvent[] = [
  {
    id: "team-lunch-dec",
    title: "Team lunch",
    type: "celebration",
    date: "2026-12-22",
    time: "13:00",
    durationMinutes: 90,
    description: "Deadlines take a pause and food takes priority. Giri will confirm the spot in Slack.",
  },
  {
    id: "year-end",
    title: "Year-end celebration",
    type: "celebration",
    date: "2026-12-23",
    time: "16:00",
    durationMinutes: 120,
    description: "A look back at the year's work, awards, and snacks.",
  },
  {
    id: "christmas",
    title: "Christmas",
    type: "celebration",
    date: "2026-12-25",
    description: "Studio holiday.",
  },
  {
    id: "new-year",
    title: "New Year celebration",
    type: "celebration",
    date: "2027-01-01",
    description: "Kick off the year together.",
  },
  {
    id: "workation-jan",
    title: "Studio workation",
    type: "staycation",
    date: "2027-01-22",
    endDate: "2027-01-24",
    location: "To be announced",
    description: "Part brainstorming, part team bonding, part “let’s just enjoy this view.”",
  },
  {
    id: "staycation-feb",
    title: "Team staycation",
    type: "staycation",
    date: "2027-02-12",
    endDate: "2027-02-13",
    location: "To be announced",
    description: "Pack your bags. Details land in #design-studio.",
  },
]
