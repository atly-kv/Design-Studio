"use client"

import Link from "next/link"
import { ArrowRightIcon, SparklesIcon } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Tile, TileHeader } from "@/components/tile"
import { CopyButton } from "@/components/copy-button"
import { HighlightedPrompt } from "@/components/prompts/highlighted-prompt"
import { useNow } from "@/hooks/use-now"
import { prompts, promptCategories } from "@/data/prompts"

function dayOfYear(d: Date) {
  const start = new Date(d.getFullYear(), 0, 0)
  return Math.floor((d.getTime() - start.getTime()) / 86_400_000)
}

export function PromptOfTheDay({ index, className }: { index?: number; className?: string }) {
  const now = useNow()
  const prompt = now ? prompts[dayOfYear(new Date(now)) % prompts.length]! : null
  const category = prompt
    ? promptCategories.find((c) => c.id === prompt.category)
    : null

  return (
    <Tile index={index} className={className}>
      <TileHeader
        icon={<SparklesIcon />}
        title="Prompt of the day"
        action={
          category ? (
            <Badge variant="secondary" className="font-normal">
              {category.label}
            </Badge>
          ) : null
        }
      />
      {prompt ? (
        <div className="flex flex-1 flex-col gap-4">
          <p className="text-lg font-semibold tracking-tight">{prompt.title}</p>
          <div className="relative flex-1">
            <HighlightedPrompt
              body={prompt.body}
              className="line-clamp-5 text-sm leading-relaxed text-muted-foreground"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CopyButton text={prompt.body} variant="secondary" copiedMessage="Prompt copied" />
            <Button asChild variant="ghost">
              <Link href={`/prompts?prompt=${prompt.id}`}>
                Fill in the blanks
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      )}
    </Tile>
  )
}
