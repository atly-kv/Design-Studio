"use client"

import Link from "next/link"
import { ArrowRightIcon, CircleCheckBigIcon, RocketIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Skeleton } from "@/components/ui/skeleton"
import { Tile, TileHeader } from "@/components/tile"
import { onboardingChecklist, onboardingItemIds } from "@/data/onboarding"
import { useOnboarding } from "@/lib/data"

export function OnboardingTile({ index, className }: { index?: number; className?: string }) {
  const { done } = useOnboarding()
  const total = onboardingItemIds.length
  const count = done?.length ?? 0
  const pct = Math.round((count / total) * 100)
  const next = onboardingChecklist
    .flatMap((g) => g.items)
    .find((i) => !done?.includes(i.id))

  return (
    <Tile index={index} className={className}>
      <TileHeader icon={<RocketIcon />} title="Your onboarding" />
      {!done ? (
        <div className="space-y-3">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-2 w-full" />
          <Skeleton className="h-4 w-3/4" />
        </div>
      ) : count >= total ? (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div className="flex items-start gap-3">
            <CircleCheckBigIcon className="mt-0.5 size-6 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-medium">You survived the onboarding scroll.</p>
              <p className="mt-1 text-sm text-muted-foreground">
                Your real adventure begins. Pass the welcome on to the next new joiner.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-4">
          <div className="flex items-baseline gap-2">
            <span className="font-mono text-4xl font-semibold tracking-tight tabular-nums">
              {pct}%
            </span>
            <span className="text-sm text-muted-foreground">
              {count} of {total} done
            </span>
          </div>
          <Progress value={pct} className="h-1.5" />
          {next ? (
            <div className="flex flex-1 flex-col justify-center rounded-xl bg-muted/60 p-3">
              <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Next up
              </p>
              <p className="mt-1 text-sm font-medium">{next.title}</p>
            </div>
          ) : null}
          <Button asChild variant="ghost" className="mt-auto -ml-2.5 w-fit">
            <Link href="/onboarding">
              {count === 0 ? "Start the checklist" : "Continue checklist"}
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        </div>
      )}
    </Tile>
  )
}
