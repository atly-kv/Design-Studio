"use client"

import * as React from "react"
import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { MemberAvatar } from "@/components/member-avatar"
import { Tile } from "@/components/tile"
import { workKinds, workProjects, type WorkKind } from "@/data/work"
import { cn } from "@/lib/utils"

export function WorkBoard() {
  const [kind, setKind] = React.useState<WorkKind | "all">("all")
  const list = workProjects.filter((p) => kind === "all" || p.kind === kind)
  const tabs = [["all", "All"], ...Object.entries(workKinds)] as [string, string][]
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {tabs.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={kind === id}
            onClick={() => setKind(id as WorkKind | "all")}
            className={cn(
              "h-8 rounded-full border px-3.5 text-sm transition-colors",
              kind === id ? "border-foreground bg-foreground text-background" : "text-muted-foreground hover:bg-muted"
            )}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Link key={p.id} href={`/projects/${p.id}`} className="group">
            <Tile index={i} className="h-full gap-3 transition-colors group-hover:bg-muted/40">
              <div className="flex items-start justify-between gap-3">
                <span className="size-3 rounded-full" style={{ background: p.tint }} />
                <ArrowUpRightIcon className="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <div>
                <h2 className="text-lg font-semibold tracking-tight">{p.name}</h2>
                <p className="text-sm text-muted-foreground">{p.tagline}</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <Badge variant="secondary">{workKinds[p.kind]}</Badge>
                <Badge variant="outline">{p.status}</Badge>
              </div>
              <div className="mt-auto flex items-center gap-1 pt-2">
                {p.team.map((m) => (
                  <MemberAvatar key={m} person={m} size="sm" />
                ))}
                <span className="ml-2 text-xs text-muted-foreground">{p.client}</span>
              </div>
            </Tile>
          </Link>
        ))}
      </div>
    </div>
  )
}
