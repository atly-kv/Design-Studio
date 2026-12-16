import type { Metadata } from "next"
import { PageHeader, PageShell, SectionHeading } from "@/components/page-header"
import { SessionsBrowser } from "@/components/sessions/sessions-browser"
import { ProposeSession } from "@/components/sessions/propose-session"
import { sessions, sessionTopics } from "@/data/sessions"

export const metadata: Metadata = { title: "Up-skilling Sessions" }

export default function SessionsPage() {
  const speakers = new Set(sessions.flatMap((s) => s.speakers))
  const recordings = sessions.filter((s) => s.recording).length
  const resources = sessions.reduce((n, s) => n + s.resources.length, 0)

  const stats = [
    { label: "Sessions", value: sessions.length },
    { label: "Speakers", value: speakers.size },
    { label: "Recordings", value: recordings },
    { label: "Resources shared", value: resources },
  ]

  return (
    <PageShell>
      <PageHeader
        eyebrow="Design Studio up-skilling"
        title="Learn from the people next to you."
        description={`Talks by the studio, for the studio — from prompting basics to the power of restraint. ${sessionTopics.length} topics, every recording and resource in one place.`}
      />

      <dl className="reveal mb-10 grid grid-cols-2 overflow-hidden rounded-2xl border bg-card md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`p-5 ${i % 2 === 1 ? "border-l" : ""} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l" : ""}`}
          >
            <dt className="text-sm text-muted-foreground">{s.label}</dt>
            <dd className="mt-1 font-mono text-3xl font-semibold tracking-tight tabular-nums">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid items-start gap-8 xl:grid-cols-[1fr_380px]">
        <div>
          <SectionHeading title="All sessions" description="Newest first. Filter by topic or find a specific talk." />
          <SessionsBrowser />
        </div>
        <aside className="xl:sticky xl:top-20">
          <SectionHeading id="propose" title="What’s next?" />
          <ProposeSession />
        </aside>
      </div>
    </PageShell>
  )
}
