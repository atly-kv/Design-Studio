import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, MessagesSquareIcon, RepeatIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PageHeader, PageShell, SectionHeading } from "@/components/page-header"
import { Tile } from "@/components/tile"
import { ProcessExplorer } from "@/components/process/process-explorer"
import {
  designPrinciples,
  handoffChecklist,
  reviewLevels,
  uxDefinition,
} from "@/data/process"
import { productDesignDocs } from "@/data/resources"

export const metadata: Metadata = { title: "Design Process" }

function UxVenn() {
  return (
    <svg viewBox="0 0 320 290" className="w-full max-w-[280px]" role="img" aria-label="UX sits where business, technology and users overlap">
      <circle cx="115" cy="105" r="82" className="fill-chart-1/10 stroke-chart-1" strokeWidth="1.5" />
      <circle cx="205" cy="105" r="82" className="fill-chart-3/10 stroke-chart-3" strokeWidth="1.5" />
      <circle cx="160" cy="185" r="82" className="fill-chart-4/10 stroke-chart-4" strokeWidth="1.5" />
      <text x="78" y="78" textAnchor="middle" className="fill-muted-foreground text-[13px] font-medium">Business</text>
      <text x="244" y="78" textAnchor="middle" className="fill-muted-foreground text-[13px] font-medium">Technology</text>
      <text x="160" y="240" textAnchor="middle" className="fill-muted-foreground text-[13px] font-medium">Users</text>
      <circle cx="160" cy="133" r="20" className="fill-foreground" />
      <text x="160" y="138" textAnchor="middle" className="fill-background text-[13px] font-semibold">UX</text>
    </svg>
  )
}

export default function ProcessPage() {
  const related = productDesignDocs.filter((d) => d.internal !== "/process")

  return (
    <PageShell>
      <PageHeader
        eyebrow="Product design"
        title="How we go from kickoff to handoff."
        description="A three-phase, iterative process that keeps every decision grounded in user research and validated through testing, without losing our minds (or files)."
      />

      <p className="-mt-4 mb-6 flex items-center gap-2 text-sm text-muted-foreground">
        <RepeatIcon className="size-4" />
        It’s a loop, not a line. What we learn in Validate feeds the next Ideate.
      </p>

      <section>
        <SectionHeading
          title="Inside each phase"
          description="Pick a phase to see the steps, who’s involved, what you walk out with and the skills that help."
        />
        <ProcessExplorer />
      </section>

      <section className="mt-14">
        <SectionHeading
          title="How we design"
          description="Six principles every file in the studio should be able to defend."
        />
        <ol className="grid gap-px overflow-hidden rounded-2xl border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {designPrinciples.map((p, i) => (
            <li
              key={p.title}
              className="reveal flex flex-col gap-2 bg-card p-5"
              style={{ "--i": i } as React.CSSProperties}
            >
              <span className="font-mono text-sm text-primary tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="font-semibold tracking-tight">{p.title}</p>
              <p className="text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Tile index={1} className="lg:col-span-7">
          <div className="mb-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
            <MessagesSquareIcon className="size-4" />
            Three levels of review
          </div>
          <ol className="flex flex-col gap-3">
            {reviewLevels.map((r, i) => (
              <li key={r.level} className="flex gap-4 rounded-xl border p-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-xs font-semibold text-accent-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                    <p className="font-semibold">{r.level}</p>
                    <p className="text-xs text-muted-foreground">{r.when}</p>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{r.focus}</p>
                  <p className="mt-2 text-xs">
                    <span className="text-muted-foreground">With </span>
                    {r.who}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </Tile>
        <Tile index={2} className="lg:col-span-5">
          <p className="mb-1 text-sm font-medium text-muted-foreground">Before you hand off</p>
          <p className="mb-4 text-xl font-semibold tracking-tight">The ready-for-dev checklist</p>
          <ul className="flex flex-col gap-2.5">
            {handoffChecklist.map((c) => (
              <li key={c} className="flex gap-2.5 text-sm">
                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded bg-brand">
                  <CheckIcon className="size-3 text-[#06202d]" />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </Tile>
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-12 lg:gap-5">
        <Tile index={1} className="gap-4 lg:col-span-7">
          <Badge variant="secondary" className="w-fit font-normal">What we mean by UX</Badge>
          {uxDefinition.ux.map((p) => (
            <p key={p} className="leading-relaxed text-pretty">{p}</p>
          ))}
          <div className="mt-2 rounded-2xl border-l-2 border-primary bg-surface p-4">
            <p className="text-sm font-semibold">Usability, a subset of UX</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{uxDefinition.usability}</p>
          </div>
        </Tile>
        <Tile index={2} className="items-center justify-center lg:col-span-5">
          <UxVenn />
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Great UX lives where business goals, technical reality and user needs overlap.
          </p>
        </Tile>
      </div>

      <section className="mt-14">
        <SectionHeading
          title="Keep reading"
          description="The rest of the product design playbook."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((d, i) => (
            <Link
              key={d.href}
              href={d.internal ?? d.href}
              className="reveal group flex flex-col gap-2 rounded-2xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40"
              style={{ "--i": i } as React.CSSProperties}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="font-semibold">{d.title}</p>
                <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="text-sm text-muted-foreground">{d.description}</p>
              {d.status === "draft" ? (
                <Badge variant="outline" className="mt-auto w-fit font-normal text-muted-foreground">Draft</Badge>
              ) : null}
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  )
}
