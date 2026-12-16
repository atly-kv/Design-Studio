import type { Metadata } from "next"
import { Suspense } from "react"
import Link from "next/link"
import { Skeleton } from "@/components/ui/skeleton"
import { PageHeader, PageShell, SectionHeading } from "@/components/page-header"
import { TeamDirectory } from "@/components/team/team-directory"
import { MemberAvatar, personShortName } from "@/components/member-avatar"
import { goToPeople, team } from "@/data/team"
import { cn } from "@/lib/utils"

export const metadata: Metadata = { title: "Team" }

function DirectorySkeleton() {
  return (
    <div>
      <div className="mb-6 flex gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-7 w-20 rounded-lg" />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="overflow-hidden rounded-2xl border">
            <Skeleton className="aspect-[4/3.4] rounded-none" />
            <div className="space-y-2 p-4">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function TeamPage() {
  return (
    <PageShell>
      <PageHeader
        eyebrow="Meet the crew"
        title={`${team.length} designers. One studio.`}
        description="Graphic, motion, visual and product designers. Your buddy will introduce you to everyone in the office — and if some teammates are on a “pajama productivity day”, you can still meet them here."
      />

      <Suspense fallback={<DirectorySkeleton />}>
        <TeamDirectory />
      </Suspense>

      <section className="mt-16">
        <SectionHeading
          id="ask"
          title="The right person to approach"
          description="Whether it’s a Figma crisis, a font debate or a coffee emergency — here’s your map."
        />
        <div className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {goToPeople.map((g, i) => (
            <div
              key={g.topic}
              className="reveal flex flex-col gap-3 bg-card p-5"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="font-medium">{g.topic}</p>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-medium",
                    g.kind === "work"
                      ? "bg-accent text-accent-foreground"
                      : "bg-brand-red/10 text-brand-red"
                  )}
                >
                  {g.kind === "work" ? "Wisdom" : "Life"}
                </span>
              </div>
              {g.note ? (
                <p className="text-sm text-muted-foreground">{g.note}</p>
              ) : null}
              <div className="mt-auto flex flex-wrap gap-2 pt-1">
                {g.people.map((p) => (
                  <Link
                    key={p}
                    href={`/team?member=${p}`}
                    scroll={false}
                    className="flex items-center gap-2 rounded-full border bg-background py-1 pr-3 pl-1 text-sm transition-colors hover:border-primary/40 hover:bg-accent"
                  >
                    <MemberAvatar person={p} size="sm" />
                    {personShortName(p)}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
