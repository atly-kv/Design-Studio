import type { Metadata } from "next"
import { PageHeader, PageShell } from "@/components/page-header"
import { CalendarView } from "@/components/calendar/calendar-view"

export const metadata: Metadata = { title: "Calendar" }

export default function CalendarPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Studio calendar"
        title="What's on at the studio."
        description="Stand-ups, the weekly meeting, up-skilling sessions, celebrations and staycations, all in one calendar."
      />
      <CalendarView />
    </PageShell>
  )
}
