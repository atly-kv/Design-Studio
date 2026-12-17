"use client"

import { useMemo, useState } from "react"
import { useSearchParams } from "next/navigation"
import { PencilIcon, PlusIcon, SearchIcon, Trash2Icon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { SkillDialog } from "@/components/skills/skill-dialog"
import { useMe, useSkills } from "@/lib/data"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tile } from "@/components/tile"
import { CopyButton } from "@/components/copy-button"
import { PlatformIcon } from "@/components/brand-icons"
import { cn } from "@/lib/utils"
import {
  platforms,
  skillPhases,
  type SkillPhase,
  type StudioSkill,
  type SkillPlatform,
} from "@/data/skills"

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-8 rounded-full border px-3.5 text-sm transition-colors",
        active
          ? "border-foreground bg-foreground text-background"
          : "text-muted-foreground hover:border-foreground/40 hover:text-foreground"
      )}
    >
      {children}
    </button>
  )
}

export function SkillsLibrary() {
  const phaseParam = useSearchParams().get("phase")
  const initialPhase = skillPhases.find((p) => p === phaseParam)
  const [platform, setPlatform] = useState<SkillPlatform | "all">("all")
  const [phase, setPhase] = useState<SkillPhase | "all">(initialPhase ?? "all")
  const [q, setQ] = useState("")
  const { skills, mutate } = useSkills()
  const { me } = useMe()
  const isAdmin = Boolean(me?.isAdmin)
  const [dialog, setDialog] = useState<{ open: boolean; skill: StudioSkill | null }>({ open: false, skill: null })

  async function remove(s: StudioSkill) {
    if (!window.confirm(`Remove "${s.name}"? This can’t be undone.`)) return
    const res = await fetch(`/api/skills/${s.id}`, { method: "DELETE" })
    if (!res.ok) return toast.error("Couldn’t remove that.")
    toast.success("Skill removed")
    mutate()
  }

  const shown = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return skills.filter(
      (s) =>
        (platform === "all" || s.platform === platform) &&
        (phase === "all" || s.phase === phase) &&
        (!needle ||
          `${s.name} ${s.summary} ${s.designUse}`.toLowerCase().includes(needle))
    )
  }, [skills, platform, phase, q])

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <Chip active={platform === "all"} onClick={() => setPlatform("all")}>
            All
          </Chip>
          {(Object.keys(platforms) as SkillPlatform[]).map((p) => (
            <Chip key={p} active={platform === p} onClick={() => setPlatform(p)}>
              <span className="flex items-center gap-1.5">
                <span className="flex size-4 items-center justify-center rounded-full bg-white">
                  <PlatformIcon platform={p} className="size-3.5 text-black" />
                </span>
                {platforms[p].label}
              </span>
            </Chip>
          ))}
          <span className="mx-1 hidden h-8 w-px bg-border md:block" />
          {skillPhases.map((p) => (
            <Chip
              key={p}
              active={phase === p}
              onClick={() => setPhase(phase === p ? "all" : p)}
            >
              {p}
            </Chip>
          ))}
        </div>
        <div className="flex w-full items-center gap-2 md:w-auto">
        {isAdmin ? (
          <Button onClick={() => setDialog({ open: true, skill: null })}>
            <PlusIcon data-icon="inline-start" />
            Add skill
          </Button>
        ) : null}
        <div className="relative w-full md:w-64">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search skills"
            className="h-9 rounded-full pl-9"
          />
        </div>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="py-16 text-center text-sm text-muted-foreground">
          Nothing matches. Try clearing a filter.
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((s, i) => (
            <Tile key={s.id} index={Math.min(i, 8)} className="gap-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="flex size-8 items-center justify-center rounded-lg border bg-background">
                    <PlatformIcon platform={s.platform} className="size-4.5" />
                  </span>
                  <span className="text-xs font-medium text-muted-foreground">
                    {platforms[s.platform].label}
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {isAdmin ? (
                    <>
                      <button
                        type="button"
                        aria-label={`Edit ${s.name}`}
                        onClick={() => setDialog({ open: true, skill: s })}
                        className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
                      >
                        <PencilIcon className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label={`Remove ${s.name}`}
                        onClick={() => remove(s)}
                        className="flex size-7 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-destructive"
                      >
                        <Trash2Icon className="size-3.5" />
                      </button>
                    </>
                  ) : null}
                  <Badge variant="secondary" className="font-normal">
                    {s.kind}
                  </Badge>
                  <Badge variant="outline" className="font-normal">
                    {s.phase}
                  </Badge>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold tracking-tight">{s.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {s.summary}
                </p>
              </div>
              <p className="text-sm leading-relaxed">
                <span className="font-medium">In design work: </span>
                {s.designUse}
              </p>
              <div className="mt-auto flex flex-col gap-3 border-t pt-4">
                <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground italic">
                  “{s.starter}”
                </p>
                <CopyButton
                  text={s.starter}
                  variant="secondary"
                  copiedMessage="Starter copied"
                />
              </div>
            </Tile>
          ))}
        </div>
      )}

      <SkillDialog
        open={dialog.open}
        onOpenChange={(o) => setDialog((d) => ({ ...d, open: o }))}
        editing={dialog.skill}
        onSaved={() => mutate()}
      />
    </div>
  )
}
