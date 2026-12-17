"use client"

import Link from "next/link"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tile, TileHeader } from "@/components/tile"
import { platforms } from "@/data/skills"
import { useSkills } from "@/lib/data"
import { PlatformIcon } from "@/components/brand-icons"

const featured = [
  "claude-frontend-design",
  "claude-artifacts",
  "chatgpt-deep-research",
  "chatgpt-images",
]

export function SkillsTile({ index, className }: { index?: number; className?: string }) {
  const { skills } = useSkills()
  const featuredPicks = featured
    .map((id) => skills.find((s) => s.id === id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s))
  const picks = featuredPicks.length ? featuredPicks : skills.slice(0, 4)
  return (
    <Tile index={index} className={className}>
      <TileHeader
        icon={<SparklesIcon />}
        title="Skills"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/skills">
              All {skills.length}
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />
      <ul className="flex flex-col divide-y">
        {picks.map((s) => (
          <li key={s.id}>
            <Link href="/skills" className="group flex items-center gap-3 py-2.5 text-sm">
              <PlatformIcon platform={s.platform} className="size-4 shrink-0" />
              <span className="font-medium group-hover:text-primary">{s.name}</span>
              <span className="flex-1 truncate text-muted-foreground">{s.summary}</span>
              <span className="shrink-0 text-xs text-muted-foreground">
                {platforms[s.platform].label}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Tile>
  )
}
