"use client"

import * as React from "react"
import { Tile } from "@/components/tile"
import { DisciplineBadge } from "@/components/discipline-badge"
import { disciplineGuides, workModes } from "@/data/how-we-work"
import { disciplines } from "@/data/team"
import { cn } from "@/lib/utils"

function Toggle<T extends string>({
  value, onChange, options, label,
}: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
      {options.map(([id, text]) => (
        <button
          key={id}
          type="button"
          aria-pressed={value === id}
          onClick={() => onChange(id)}
          className={cn(
            "h-8 rounded-full border px-3.5 text-sm transition-colors",
            value === id ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:bg-muted"
          )}
        >
          {text}
        </button>
      ))}
    </div>
  )
}

export function HowWeWork() {
  const [mode, setMode] = React.useState<keyof typeof workModes>("internal")
  const [disc, setDisc] = React.useState(disciplineGuides[0]!.discipline)
  const m = workModes[mode]
  const g = disciplineGuides.find((d) => d.discipline === disc)!
  return (
    <div className="flex flex-col gap-14">
      <section className="flex flex-col gap-5">
        <h2 className="text-lg font-semibold tracking-tight">Internal or client</h2>
        <Toggle
          label="Work type"
          value={mode}
          onChange={setMode}
          options={Object.entries(workModes).map(([id, v]) => [id as keyof typeof workModes, v.label])}
        />
        <p className="max-w-2xl text-sm text-muted-foreground">{m.blurb}</p>
        <div className="grid gap-4 sm:grid-cols-2">
          {m.sections.map((s) => (
            <Tile key={s.title}>
              <h3 className="mb-3 text-sm font-medium text-muted-foreground">{s.title}</h3>
              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-brand">
                {s.points.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </Tile>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-5">
        <h2 className="text-lg font-semibold tracking-tight">By discipline</h2>
        <Toggle
          label="Discipline"
          value={disc}
          onChange={setDisc}
          options={disciplineGuides.map((d) => [d.discipline, disciplines[d.discipline].label])}
        />
        <Tile className="gap-5">
          <div className="flex items-center gap-3">
            <DisciplineBadge discipline={g.discipline} />
            <p className="text-sm text-muted-foreground">{disciplines[g.discipline].description}</p>
          </div>
          <dl className="grid gap-5 sm:grid-cols-2">
            {([
              ["Your first week", g.firstWeek],
              ["Where the work lives", g.where],
              ["File naming", g.naming],
              ["Finished means", g.finished],
            ] as const).map(([k, v]) => (
              <div key={k}>
                <dt className="mb-1 text-xs text-muted-foreground">{k}</dt>
                <dd className="text-sm leading-relaxed">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="flex flex-wrap gap-1.5 border-t pt-4">
            {g.tools.map((t) => (
              <span key={t} className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{t}</span>
            ))}
          </div>
        </Tile>
      </section>
    </div>
  )
}
