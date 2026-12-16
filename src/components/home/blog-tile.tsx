"use client"

import Link from "next/link"
import { ArrowRightIcon, NotebookPenIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { AccountAvatar, accountShortName } from "@/components/member-avatar"
import { Tile, TileHeader } from "@/components/tile"
import { readingMinutes } from "@/data/blog"
import { useBlog, useMe } from "@/lib/data"

export function BlogTile({ index, className }: { index?: number; className?: string }) {
  const { me } = useMe()
  const { posts } = useBlog()
  const published = posts?.filter((p) => p.status === "published") ?? []
  const waiting = posts?.filter((p) => p.canReview).length ?? 0
  const changes = posts?.filter((p) => p.isMine && p.status === "changes_requested").length ?? 0

  return (
    <Tile index={index} className={className}>
      <TileHeader
        icon={<NotebookPenIcon />}
        title="From the blog"
        action={
          <Button asChild variant="ghost" size="sm">
            <Link href="/blog">
              All posts
              <ArrowRightIcon data-icon="inline-end" />
            </Link>
          </Button>
        }
      />

      {me?.isReviewer && waiting ? (
        <Link
          href="/blog"
          className="mb-3 rounded-xl bg-brand-red/10 px-3 py-2 text-sm font-medium text-brand-red"
        >
          {waiting} post{waiting > 1 ? "s" : ""} waiting for your review
        </Link>
      ) : null}
      {changes ? (
        <Link
          href="/blog"
          className="mb-3 rounded-xl bg-amber-500/15 px-3 py-2 text-sm font-medium text-amber-900 dark:text-amber-200"
        >
          A reviewer asked for changes on {changes} of your posts
        </Link>
      ) : null}

      {!posts ? (
        <div className="space-y-3">
          <Skeleton className="h-4 w-3/4" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ) : published.length ? (
        <ul className="flex flex-col divide-y">
          {published.slice(0, 3).map((p) => (
            <li key={p.id}>
              <Link href="/blog" className="group block py-3 first:pt-0 last:pb-0">
                <p className="truncate font-medium group-hover:text-primary">{p.title}</p>
                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <AccountAvatar person={p.author} size="sm" className="size-4" />
                  {accountShortName(p.author)} &middot; {readingMinutes(p.body)} min read
                </p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="flex flex-1 flex-col items-start justify-center gap-3">
          <p className="text-sm text-muted-foreground">
            No posts yet. Share a lesson, a teardown or a workflow with the studio.
          </p>
          <Button asChild variant="secondary">
            <Link href="/blog">Write the first post</Link>
          </Button>
        </div>
      )}
    </Tile>
  )
}
