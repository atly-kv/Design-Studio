"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowRightIcon, CheckIcon, ClockIcon, UsersIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { PlatformIcon } from "@/components/brand-icons"
import { phaseDetails, processPhases } from "@/data/process"
import { useSkills } from "@/lib/data"
import { cn } from "@/lib/utils"

/** Three phases as tabs; the selected phase shows its steps beside a facts panel. */
export function ProcessExplorer() {
  const [active, setActive] = React.useState(0)
  const { skills } = useSkills()
  const phase = processPhases[active]!
  const detail = phaseDetails[phase.id]
  const phaseSkills = skills.filter((k) => k.phase === phase.title).slice(0, 4)

  return (
    <div className="flex flex-col gap-4">
      <div role="tablist" aria-label="Design phases" className="grid gap-3 md:grid-cols-3">
        {processPhases.map((p, i) => {
          const on = i === active
          return (
            <button
              key={p.id}
              role="tab"
              type="button"
              aria-selected={on}
              onClick={() => setActive(i)}
              className={cn(
                "flex flex-col gap-1.5 rounded-2xl border p-5 text-left transition-colors",
                on ? "border-brand bg-accent/50" : "bg-card hover:bg-muted/60"
              )}
            >
              <span className="flex items-center justify-between">
                <span
                  className={cn(
                    "flex size-7 items-center justify-center rounded-full font-mono text-xs font-semibold",
                    on ? "bg-brand text-[#06202d]" : "bg-muted text-muted-foreground"
                  )}
                >
                  {i + 1}
                </span>
                <span className="text-xs text-muted-foreground">{phaseDetails[p.id].duration}</span>
              </span>
              <span className="mt-2 text-xl font-semibold tracking-tight">{p.title}</span>
              <span className="text-sm text-muted-foreground">{p.summary}</span>
            </button>
          )
        })}
      </div>

      <div key={phase.id} className="reveal grid gap-4 lg:grid-cols-12 lg:gap-5">
        <ol className="flex flex-col gap-2.5 lg:col-span-7">
          {phase.steps.map((s, i) => (
            <li key={s.title} className="flex gap-4 rounded-2xl border bg-card p-4">
              <span className="font-mono text-sm text-muted-foreground tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-semibold tracking-tight">{s.title}</p>
                <p className="mt-0.5 text-sm text-muted-foreground">{s.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <aside className="flex flex-col gap-5 rounded-2xl border bg-card p-5 lg:col-span-5">
          <div className="flex flex-col gap-2 text-sm">
            <p className="flex items-center gap-2">
              <ClockIcon className="size-4 text-muted-foreground" />
              {detail.duration}
            </p>
            <p className="flex items-start gap-2">
              <UsersIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
              {detail.who}
            </p>
          </div>

          <div>
            <h3 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
              You walk out with
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {detail.deliverables.map((d) => (
                <Badge key={d} variant="secondary" className="font-normal">
                  {d}
                </Badge>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-surface p-3 text-sm">
            <p className="mb-1 flex items-center gap-1.5 font-medium">
              <CheckIcon className="size-4 text-brand" />
              Done when
            </p>
            <p className="text-muted-foreground">{detail.exit}</p>
          </div>

          {phaseSkills.length ? (
            <div>
              <h3 className="mb-2 text-xs font-medium tracking-wider text-muted-foreground uppercase">
                Skills that help here
              </h3>
              <ul className="flex flex-col divide-y rounded-xl border">
                {phaseSkills.map((k) => (
                  <li key={k.id}>
                    <Link
                      href={`/skills?phase=${phase.title}`}
                      className="flex items-center gap-2.5 px-3 py-2 text-sm hover:bg-muted"
                    >
                      <PlatformIcon platform={k.platform} className="size-4 shrink-0" />
                      <span className="min-w-0 flex-1 truncate">{k.name}</span>
                      <ArrowRightIcon className="size-3.5 text-muted-foreground" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </aside>
      </div>
    </div>
  )
}
