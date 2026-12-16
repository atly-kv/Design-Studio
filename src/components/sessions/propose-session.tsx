"use client"

import * as React from "react"
import { ArrowBigUpIcon, LightbulbIcon, LoaderCircleIcon, PlusIcon } from "lucide-react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { AccountAvatar, accountShortName } from "@/components/member-avatar"
import { ConfirmRemove } from "@/components/confirm-remove"
import { sessionTopics, type SessionTopic } from "@/data/sessions"
import { useMe, useProposals, type NewProposal } from "@/lib/data"
import { limits } from "@/lib/api-types"
import { timeAgo } from "@/lib/schedule"
import { useNow } from "@/hooks/use-now"
import { cn } from "@/lib/utils"

type Errors = Partial<Record<"title" | "speaker" | "topic" | "summary", string>>

function ProposeDialog({ onCreate }: { onCreate: (p: NewProposal) => Promise<boolean> }) {
  const [open, setOpen] = React.useState(false)
  const [submitting, setSubmitting] = React.useState(false)
  const { me, member } = useMe()
  const [errors, setErrors] = React.useState<Errors>({})
  const [topic, setTopic] = React.useState<SessionTopic | "">("")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const title = String(data.get("title") ?? "").trim()
    const speaker = String(data.get("speaker") ?? "").trim()
    const summary = String(data.get("summary") ?? "").trim()
    const next: Errors = {}
    if (title.length < limits.proposalTitle.min)
      next.title = "Give the session a title (at least 4 characters)."
    if (speaker.length < limits.proposalSpeaker.min)
      next.speaker = "Who’s presenting? It can be you, or someone you’d love to hear from."
    if (!topic) next.topic = "Pick the closest topic."
    if (summary.length > limits.proposalSummary.max)
      next.summary = "Keep the summary under 600 characters."
    setErrors(next)
    if (Object.keys(next).length) return

    setSubmitting(true)
    const ok = await onCreate({ title, speaker, topic: topic as SessionTopic, summary })
    setSubmitting(false)
    if (!ok) return
    setOpen(false)
    setTopic("")
    toast.success("Session idea is on the board", {
      description: "The whole studio can see and upvote it now.",
    })
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        setOpen(o)
        if (!o) setErrors({})
      }}
    >
      <DialogTrigger asChild>
        <Button>
          <PlusIcon data-icon="inline-start" />
          Propose a session
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Propose an up-skilling session</DialogTitle>
          <DialogDescription>
            Learned something worth sharing, or want someone to teach you? Pitch it here.
          </DialogDescription>
        </DialogHeader>
        <form id="propose-form" onSubmit={onSubmit} noValidate>
          <FieldGroup className="gap-5">
            <Field data-invalid={Boolean(errors.title)}>
              <FieldLabel htmlFor="p-title">Session title</FieldLabel>
              <Input
                id="p-title"
                name="title"
                maxLength={limits.proposalTitle.max}
                placeholder="e.g. Variables & modes in Figma"
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title ? <FieldError>{errors.title}</FieldError> : null}
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field data-invalid={Boolean(errors.speaker)}>
                <FieldLabel htmlFor="p-speaker">Speaker</FieldLabel>
                <Input
                  id="p-speaker"
                  name="speaker"
                  maxLength={limits.proposalSpeaker.max}
                  defaultValue={member?.name ?? me?.name ?? ""}
                  placeholder="Your name"
                  aria-invalid={Boolean(errors.speaker)}
                />
                {errors.speaker ? <FieldError>{errors.speaker}</FieldError> : null}
              </Field>
              <Field data-invalid={Boolean(errors.topic)}>
                <FieldLabel htmlFor="p-topic">Topic</FieldLabel>
                <Select value={topic} onValueChange={(v) => setTopic(v as SessionTopic)}>
                  <SelectTrigger id="p-topic" className="w-full" aria-invalid={Boolean(errors.topic)}>
                    <SelectValue placeholder="Choose a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {sessionTopics.map((t) => (
                      <SelectItem key={t} value={t}>
                        {t}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.topic ? <FieldError>{errors.topic}</FieldError> : null}
              </Field>
            </div>
            <Field data-invalid={Boolean(errors.summary)}>
              <FieldLabel htmlFor="p-summary">What will people walk away with?</FieldLabel>
              <Textarea
                id="p-summary"
                name="summary"
                rows={3}
                maxLength={limits.proposalSummary.max}
                placeholder="Two or three lines is plenty."
                aria-invalid={Boolean(errors.summary)}
              />
              {errors.summary ? (
                <FieldError>{errors.summary}</FieldError>
              ) : (
                <FieldDescription>Optional, but it helps the team vote.</FieldDescription>
              )}
            </Field>
          </FieldGroup>
        </form>
        <DialogFooter>
          <Button variant="outline" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" form="propose-form" disabled={submitting}>
            {submitting ? <LoaderCircleIcon data-icon="inline-start" className="animate-spin" /> : null}
            Submit proposal
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

function BoardSkeleton() {
  return (
    <ul className="mt-5 flex flex-col divide-y border-t" aria-hidden>
      {[0, 1].map((i) => (
        <li key={i} className="flex items-start gap-4 py-4">
          <Skeleton className="h-[52px] w-12 rounded-xl" />
          <div className="flex-1 space-y-2 pt-1">
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-3 w-1/3" />
          </div>
        </li>
      ))}
    </ul>
  )
}

export function ProposeSession() {
  const { proposals, propose, remove, vote } = useProposals()
  const now = useNow()

  const sorted = proposals
    ? [...proposals].sort((a, b) => b.votes - a.votes || b.createdAt - a.createdAt)
    : undefined

  return (
    <div className="rounded-2xl border bg-card p-5 sm:p-6">
      <div className="flex flex-col items-start gap-4">
        <div>
          <h3 className="font-semibold">Session ideas board</h3>
          <p className="mt-1 max-w-[52ch] text-sm text-muted-foreground">
            Pitch a talk or request a topic, then upvote what you want next. Everyone in the
            studio sees the board, and the most-wanted ideas get picked up at the Wednesday
            studio meeting.
          </p>
        </div>
        <ProposeDialog onCreate={async (p) => Boolean(await propose(p))} />
      </div>

      {!sorted ? (
        <BoardSkeleton />
      ) : sorted.length ? (
        <ul className="mt-5 flex flex-col divide-y border-t">
          {sorted.map((p) => (
            <li key={p.id} className="flex items-start gap-4 py-4">
              <button
                type="button"
                onClick={() => vote(p.id, !p.voted)}
                aria-pressed={p.voted}
                aria-label={p.voted ? "Remove upvote" : "Upvote"}
                className={cn(
                  "flex w-12 shrink-0 flex-col items-center rounded-xl border py-1.5 transition-all active:scale-95",
                  p.voted
                    ? "border-primary bg-primary/10 text-primary"
                    : "text-muted-foreground hover:border-foreground/20 hover:text-foreground"
                )}
              >
                <ArrowBigUpIcon className={cn("size-5", p.voted && "fill-current")} />
                <span className="font-mono text-sm font-semibold tabular-nums">{p.votes}</span>
              </button>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <p className="font-medium">{p.title}</p>
                  <Badge variant="secondary" className="font-normal">
                    {p.topic}
                  </Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">by {p.speaker}</p>
                {p.summary ? <p className="mt-2 text-sm text-pretty">{p.summary}</p> : null}
                <p className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <AccountAvatar person={p.createdBy} size="sm" className="size-4" />
                  Proposed by {accountShortName(p.createdBy)}
                  {now ? <span aria-hidden>·</span> : null}
                  {now ? <span>{timeAgo(p.createdAt, now)}</span> : null}
                </p>
              </div>
              {p.canDelete ? (
                <ConfirmRemove
                  label="Remove this idea"
                  description="It disappears from the board for everyone, votes included."
                  onConfirm={async () => {
                    if (await remove(p.id)) toast.success("Idea removed")
                  }}
                />
              ) : null}
            </li>
          ))}
        </ul>
      ) : (
        <Empty className="mt-5 border-t pt-8 pb-2">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <LightbulbIcon />
            </EmptyMedia>
            <EmptyTitle>No ideas on the board yet</EmptyTitle>
            <EmptyDescription>
              The last session was in January. Be the one who gets the next one going.
            </EmptyDescription>
          </EmptyHeader>
        </Empty>
      )}
    </div>
  )
}
