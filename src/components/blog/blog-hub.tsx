"use client"

import * as React from "react"
import {
  BadgeCheckIcon,
  ClockIcon,
  MessageSquareWarningIcon,
  NotebookPenIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react"
import { toast } from "sonner"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { Textarea } from "@/components/ui/textarea"
import { AccountAvatar, accountShortName } from "@/components/member-avatar"
import { ConfirmRemove } from "@/components/confirm-remove"
import { PageHeader, PageShell } from "@/components/page-header"
import { PostBody } from "@/components/blog/post-body"
import { PostEditor } from "@/components/blog/post-editor"
import { blogLimits, blogReviewerIds, blogStatusLabel, readingMinutes, type BlogStatus } from "@/data/blog"
import { getMember } from "@/data/team"
import type { BlogPostItem } from "@/lib/api-types"
import { useBlog, useMe } from "@/lib/data"
import { cn } from "@/lib/utils"

type Tab = "published" | "mine" | "review"

const statusStyle: Record<BlogStatus, string> = {
  published: "bg-emerald-500/15 text-emerald-800 dark:text-emerald-200",
  pending: "bg-amber-500/15 text-amber-900 dark:text-amber-200",
  changes_requested: "bg-rose-500/15 text-rose-900 dark:text-rose-200",
}

const dateOf = (p: BlogPostItem) =>
  new Date(p.publishedAt ?? p.createdAt).toLocaleDateString(undefined, {
    day: "numeric",
    month: "short",
    year: "numeric",
  })

function StatusBadge({ status }: { status: BlogStatus }) {
  const Icon =
    status === "published" ? BadgeCheckIcon : status === "pending" ? ClockIcon : MessageSquareWarningIcon
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
        statusStyle[status]
      )}
    >
      <Icon className="size-3" />
      {blogStatusLabel[status]}
    </span>
  )
}

function PostCard({
  post,
  index,
  showStatus,
  onOpen,
}: {
  post: BlogPostItem
  index: number
  showStatus: boolean
  onOpen: () => void
}) {
  return (
    <article
      className="reveal group relative flex flex-col rounded-2xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
      style={{ "--i": Math.min(index, 8) } as React.CSSProperties}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary" className="font-normal">
          {post.category}
        </Badge>
        {showStatus || post.status !== "published" ? <StatusBadge status={post.status} /> : null}
      </div>
      <h3 className="mt-3 text-lg font-semibold tracking-tight text-balance">
        <button
          type="button"
          onClick={onOpen}
          className="text-left outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
        >
          {post.title}
        </button>
      </h3>
      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">{post.summary}</p>
      <div className="mt-auto flex items-center gap-2 pt-5 text-xs text-muted-foreground">
        <AccountAvatar person={post.author} size="sm" className="size-5" />
        <span className="font-medium text-foreground">{accountShortName(post.author)}</span>
        <span aria-hidden>·</span>
        <span>{dateOf(post)}</span>
        <span aria-hidden>·</span>
        <span>{readingMinutes(post.body)} min read</span>
      </div>
    </article>
  )
}

function ReviewPanel({
  onReview,
}: {
  onReview: (decision: "approve" | "changes", note: string) => Promise<boolean>
}) {
  const [note, setNote] = React.useState("")
  const [busy, setBusy] = React.useState<"approve" | "changes" | null>(null)

  async function act(decision: "approve" | "changes") {
    if (decision === "changes" && note.trim().length < 5) {
      toast.error("Tell the author what to change (a sentence is enough).")
      return
    }
    setBusy(decision)
    await onReview(decision, note)
    setBusy(null)
  }

  return (
    <div className="mt-6 rounded-2xl border bg-muted/40 p-4">
      <p className="text-sm font-semibold">Your review</p>
      <p className="mt-1 text-sm text-muted-foreground">
        Approve to publish it to the whole studio, or send it back with notes.
      </p>
      <Textarea
        value={note}
        onChange={(e) => setNote(e.target.value)}
        rows={3}
        maxLength={blogLimits.note.max}
        placeholder="Feedback for the author (required if you request changes)"
        className="mt-3 bg-background"
      />
      <div className="mt-3 flex flex-wrap justify-end gap-2">
        <Button variant="outline" disabled={busy !== null} onClick={() => act("changes")}>
          Request changes
        </Button>
        <Button disabled={busy !== null} onClick={() => act("approve")}>
          Approve &amp; publish
        </Button>
      </div>
    </div>
  )
}

function Reader({
  post,
  onClose,
  onEdit,
  onReview,
  onRemove,
}: {
  post: BlogPostItem | undefined
  onClose: () => void
  onEdit: (p: BlogPostItem) => void
  onReview: (p: BlogPostItem, d: "approve" | "changes", note: string) => Promise<boolean>
  onRemove: (p: BlogPostItem) => void
}) {
  return (
    <Dialog open={!!post} onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-2xl">
        {post ? (
          <>
            <DialogHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="font-normal">
                  {post.category}
                </Badge>
                <StatusBadge status={post.status} />
              </div>
              <DialogTitle className="text-2xl leading-tight text-balance">{post.title}</DialogTitle>
              <DialogDescription className="flex flex-wrap items-center gap-2">
                <AccountAvatar person={post.author} size="sm" className="size-5" />
                {accountShortName(post.author)} · {dateOf(post)} · {readingMinutes(post.body)} min read
              </DialogDescription>
            </DialogHeader>

            {post.status === "changes_requested" && post.reviewNote ? (
              <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm">
                <p className="font-semibold">
                  {post.reviewer ? `${accountShortName(post.reviewer)} asked for changes` : "Changes requested"}
                </p>
                <p className="mt-1 whitespace-pre-line text-muted-foreground">{post.reviewNote}</p>
              </div>
            ) : null}

            <p className="border-l-2 border-primary/40 pl-4 text-base text-muted-foreground italic">
              {post.summary}
            </p>
            <PostBody body={post.body} />

            {post.status === "published" && post.reviewer ? (
              <p className="flex items-center gap-1.5 border-t pt-4 text-xs text-muted-foreground">
                <BadgeCheckIcon className="size-3.5 text-emerald-600" />
                Reviewed by {accountShortName(post.reviewer)}
              </p>
            ) : null}

            {post.canReview ? (
              <ReviewPanel onReview={(d, n) => onReview(post, d, n)} />
            ) : null}

            {post.canEdit || post.canDelete ? (
              <div className="flex items-center justify-end gap-2 border-t pt-4">
                {post.canEdit ? (
                  <Button variant="outline" onClick={() => onEdit(post)}>
                    <PencilIcon data-icon="inline-start" />
                    {post.status === "changes_requested" ? "Edit & resubmit" : "Edit"}
                  </Button>
                ) : null}
                {post.canDelete ? (
                  <ConfirmRemove
                    label="Remove this post"
                    description="It's deleted for good, including any review notes."
                    onConfirm={() => onRemove(post)}
                  />
                ) : null}
              </div>
            ) : null}
          </>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

export function BlogHub() {
  const { me } = useMe()
  const { posts, submit, edit, review, remove } = useBlog()
  const [tab, setTab] = React.useState<Tab>("published")
  const [openId, setOpenId] = React.useState<string | null>(null)
  const [editor, setEditor] = React.useState<{ open: boolean; post: BlogPostItem | null }>({
    open: false,
    post: null,
  })

  const published = posts?.filter((p) => p.status === "published") ?? []
  const mine = posts?.filter((p) => p.isMine) ?? []
  const queue = posts?.filter((p) => p.status === "pending" && !p.isMine) ?? []
  const open = posts?.find((p) => p.id === openId)

  const tabs: { id: Tab; label: string; count?: number }[] = [
    { id: "published", label: "Published", count: published.length },
    { id: "mine", label: "My posts", count: mine.length },
    ...(me?.isReviewer ? [{ id: "review" as const, label: "Review queue", count: queue.length }] : []),
  ]
  const list = tab === "published" ? published : tab === "mine" ? mine : queue

  const reviewers = blogReviewerIds
    .map((id) => getMember(id)?.nickname)
    .filter(Boolean)
    .join(" and ")

  return (
    <PageShell>
      <PageHeader
        eyebrow="Studio blog"
        title="Write it down. Pass it on."
        description={`Anyone in the studio can submit a post. ${reviewers} review each one before it goes live.`}
        actions={
          <Button onClick={() => setEditor({ open: true, post: null })}>
            <PlusIcon data-icon="inline-start" />
            Write a post
          </Button>
        }
      />

      <div className="mb-6 inline-flex rounded-lg border bg-muted/40 p-0.5" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
              tab === t.id && "bg-background text-foreground ring-1 ring-border"
            )}
          >
            {t.label}
            {t.count ? (
              <span
                className={cn(
                  "rounded-full px-1.5 text-xs tabular-nums",
                  t.id === "review" ? "bg-brand-red text-white" : "bg-muted text-muted-foreground"
                )}
              >
                {t.count}
              </span>
            ) : null}
          </button>
        ))}
      </div>

      {!posts ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <Skeleton key={i} className="h-44 rounded-2xl" />
          ))}
        </div>
      ) : list.length ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => (
            <PostCard
              key={p.id}
              post={p}
              index={i}
              showStatus={tab !== "published"}
              onOpen={() => setOpenId(p.id)}
            />
          ))}
        </div>
      ) : (
        <Empty className="rounded-2xl border border-dashed py-14">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <NotebookPenIcon />
            </EmptyMedia>
            <EmptyTitle>
              {tab === "published"
                ? "Nothing published yet"
                : tab === "mine"
                  ? "You haven’t written anything yet"
                  : "No posts waiting for review"}
            </EmptyTitle>
            <EmptyDescription>
              {tab === "review"
                ? "You’re all caught up. New submissions show up here."
                : "Got a lesson, a teardown or a workflow worth sharing? Write the first one."}
            </EmptyDescription>
          </EmptyHeader>
          {tab !== "review" ? (
            <Button onClick={() => setEditor({ open: true, post: null })}>
              <PlusIcon data-icon="inline-start" />
              Write a post
            </Button>
          ) : null}
        </Empty>
      )}

      <Reader
        post={open}
        onClose={() => setOpenId(null)}
        onEdit={(p) => {
          setOpenId(null)
          setEditor({ open: true, post: p })
        }}
        onReview={async (p, decision, note) => {
          const updated = await review(p.id, decision, note)
          if (!updated) return false
          toast.success(decision === "approve" ? "Published to the studio" : "Sent back to the author")
          if (decision === "approve") setTab("published")
          setOpenId(null)
          return true
        }}
        onRemove={async (p) => {
          if (await remove(p.id)) {
            setOpenId(null)
            toast.success("Post removed")
          }
        }}
      />

      <PostEditor
        open={editor.open}
        onOpenChange={(o) => setEditor((s) => ({ ...s, open: o }))}
        editing={editor.post}
        onSave={async (input) => {
          const saved = editor.post ? await edit(editor.post.id, input) : await submit(input)
          if (!saved) return false
          toast.success(editor.post ? "Resubmitted for review" : "Submitted for review", {
            description: "A reviewer will take a look. You can follow it under My posts.",
          })
          setTab("mine")
          return true
        }}
      />
    </PageShell>
  )
}
