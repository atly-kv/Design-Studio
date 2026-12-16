"use client"

import * as React from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { toast } from "sonner"
import {
  LayersIcon,
  SearchIcon,
  SearchXIcon,
  StarIcon,
  UserPenIcon,
  XIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { CopyButton } from "@/components/copy-button"
import { PromptWorkbench } from "@/components/prompts/prompt-workbench"
import { HighlightedPrompt } from "@/components/prompts/highlighted-prompt"
import { AddPromptDialog } from "@/components/prompts/add-prompt-dialog"
import {
  extractVariables,
  promptCategories,
  prompts as basePrompts,
  type Prompt,
  type PromptCategoryId,
} from "@/data/prompts"
import { AccountAvatar, accountShortName } from "@/components/member-avatar"
import { ConfirmRemove } from "@/components/confirm-remove"
import { useFavorites, useSharedPrompts } from "@/lib/data"
import type { SharedPrompt } from "@/lib/api-types"
import { cn } from "@/lib/utils"

type View = "all" | "favorites" | "mine" | PromptCategoryId

const categoryById = Object.fromEntries(promptCategories.map((c) => [c.id, c]))

function PromptCard({
  prompt,
  favorite,
  index,
  onOpen,
  onToggleFavorite,
  onDelete,
}: {
  prompt: Prompt | SharedPrompt
  favorite: boolean
  index: number
  onOpen: () => void
  onToggleFavorite: () => void
  onDelete?: () => void
}) {
  const createdBy = "createdBy" in prompt ? prompt.createdBy : null
  const vars = extractVariables(prompt.body)
  const cat = categoryById[prompt.category]
  return (
    <article
      className="reveal group relative flex flex-col rounded-2xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40"
      style={{ "--i": Math.min(index, 12) } as React.CSSProperties}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary" className="font-normal">
            {cat?.label}
          </Badge>
          {createdBy ? (
            <Badge variant="outline" className="gap-1.5 pl-1 font-normal text-muted-foreground">
              <AccountAvatar person={createdBy} size="sm" className="size-4" />
              {accountShortName(createdBy)}
            </Badge>
          ) : null}
        </div>
        <button
          type="button"
          onClick={onToggleFavorite}
          aria-pressed={favorite}
          aria-label={favorite ? "Remove from favourites" : "Add to favourites"}
          className="relative z-10 -m-1.5 rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <StarIcon className={cn("size-4", favorite && "fill-amber-400 text-amber-400")} />
        </button>
      </div>

      <h3 className="mt-3 font-semibold tracking-tight">
        <button
          type="button"
          onClick={onOpen}
          className="text-left outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/50"
        >
          {prompt.title}
        </button>
      </h3>
      <HighlightedPrompt
        body={prompt.body}
        inline
        className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground"
      />

      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <span className="text-xs text-muted-foreground">
          {vars.length ? `${vars.length} blank${vars.length > 1 ? "s" : ""} to fill` : "Ready to use"}
        </span>
        <div className="relative z-10 flex gap-1">
          {onDelete ? (
            <ConfirmRemove
              label="Remove this prompt"
              description="It’s removed from the library for everyone in the studio."
              onConfirm={onDelete}
            />
          ) : null}
          <CopyButton text={prompt.body} variant="ghost" size="sm" copiedMessage="Prompt copied" />
        </div>
      </div>
    </article>
  )
}

export function PromptLibrary() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { ids: favoriteIds, toggle: toggleFavorite } = useFavorites()
  const { prompts: shared, add, remove } = useSharedPrompts()
  const favorites = favoriteIds ?? []
  const [query, setQuery] = React.useState("")

  const view = (searchParams.get("category") as View | null) ?? "all"
  const openId = searchParams.get("prompt")

  const all: (Prompt | SharedPrompt)[] = React.useMemo(
    () => [...(shared ?? []), ...basePrompts],
    [shared]
  )
  const openPrompt = openId ? all.find((p) => p.id === openId) : undefined

  const setParam = React.useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString())
      if (value) params.set(key, value)
      else params.delete(key)
      const qs = params.toString()
      router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  const q = query.trim().toLowerCase()
  const visible = all.filter((p) => {
    if (view === "favorites" && !favorites.includes(p.id)) return false
    if (view === "mine" && !p.custom) return false
    if (view !== "all" && view !== "favorites" && view !== "mine" && p.category !== view) return false
    if (!q) return true
    return `${p.title} ${p.body} ${categoryById[p.category]?.label}`.toLowerCase().includes(q)
  })

  const navItems: { id: View; label: string; count: number; icon?: React.ReactNode }[] = [
    { id: "all", label: "All prompts", count: all.length, icon: <LayersIcon /> },
    {
      id: "favorites",
      label: "Favourites",
      count: all.filter((p) => favorites.includes(p.id)).length,
      icon: <StarIcon />,
    },
    { id: "mine", label: "Studio-added", count: shared?.length ?? 0, icon: <UserPenIcon /> },
  ]

  const activeCategory =
    view !== "all" && view !== "favorites" && view !== "mine" ? categoryById[view] : undefined

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[230px_1fr] lg:gap-8">
      {/* Category nav (desktop) */}
      <nav className="hidden lg:sticky lg:top-20 lg:block" aria-label="Prompt categories">
        <ul className="flex flex-col gap-0.5">
          {navItems.map((n) => (
            <li key={n.id}>
              <button
                type="button"
                onClick={() => setParam("category", n.id === "all" ? null : n.id)}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors [&_svg]:size-4",
                  view === n.id ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {n.icon}
                <span className="flex-1 text-left">{n.label}</span>
                <span className="font-mono text-xs tabular-nums">{n.count}</span>
              </button>
            </li>
          ))}
        </ul>
        {(["Ideate", "Create", "Validate"] as const).map((phase) => (
          <div key={phase} className="mt-5">
            <p className="mb-1.5 px-2.5 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
              {phase}
            </p>
            <ul className="flex flex-col gap-0.5">
              {promptCategories
                .filter((c) => c.phase === phase)
                .map((c) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => setParam("category", c.id)}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                        view === c.id ? "bg-accent font-medium text-accent-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <span className="flex-1 text-left">{c.label}</span>
                      <span className="font-mono text-xs tabular-nums">
                        {all.filter((p) => p.category === c.id).length}
                      </span>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </nav>

      <div className="min-w-0">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Category select (mobile) */}
          <Select value={view} onValueChange={(v) => setParam("category", v === "all" ? null : v)}>
            <SelectTrigger className="w-full sm:w-52 lg:hidden" aria-label="Category">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {navItems.map((n) => (
                <SelectItem key={n.id} value={n.id}>
                  {n.label}
                </SelectItem>
              ))}
              {promptCategories.map((c) => (
                <SelectItem key={c.id} value={c.id}>
                  {c.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <InputGroup className="h-9 sm:max-w-sm">
            <InputGroupAddon>
              <SearchIcon />
            </InputGroupAddon>
            <InputGroupInput
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search prompts…"
              aria-label="Search prompts"
            />
            {query ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton size="icon-xs" aria-label="Clear search" onClick={() => setQuery("")}>
                  <XIcon />
                </InputGroupButton>
              </InputGroupAddon>
            ) : null}
          </InputGroup>
          <div className="sm:ml-auto">
            <AddPromptDialog
              defaultCategory={activeCategory?.id}
              onCreate={async (input) => {
                const created = await add(input)
                if (created) setParam("category", "mine")
                return Boolean(created)
              }}
            />
          </div>
        </div>

        {activeCategory ? (
          <div className="mb-5 flex items-baseline gap-3 border-b pb-4">
            <h2 className="text-lg font-semibold tracking-tight">{activeCategory.label}</h2>
            <p className="text-sm text-muted-foreground">{activeCategory.description}</p>
          </div>
        ) : null}

        {(view === "mine" && !shared) || (view === "favorites" && !favoriteIds) ? (
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3" aria-hidden>
            {[0, 1].map((i) => (
              <div key={i} className="flex flex-col gap-3 rounded-2xl border bg-card p-5">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        ) : visible.length ? (
          <div className="grid gap-4 md:grid-cols-2 2xl:grid-cols-3">
            {visible.map((p, i) => (
              <PromptCard
                key={p.id}
                prompt={p}
                index={i}
                favorite={favorites.includes(p.id)}
                onOpen={() => setParam("prompt", p.id)}
                onToggleFavorite={() => toggleFavorite(p.id)}
                onDelete={
                  "canDelete" in p && p.canDelete
                    ? async () => {
                        if (await remove(p.id)) toast.success("Prompt removed")
                      }
                    : undefined
                }
              />
            ))}
          </div>
        ) : (
          <Empty className="rounded-2xl border border-dashed py-16">
            <EmptyHeader>
              <EmptyMedia variant="icon">
                {view === "favorites" ? <StarIcon /> : view === "mine" ? <UserPenIcon /> : <SearchXIcon />}
              </EmptyMedia>
              <EmptyTitle>
                {view === "favorites"
                  ? "No favourites yet"
                  : view === "mine"
                    ? "No studio-added prompts yet"
                    : "No prompts match"}
              </EmptyTitle>
              <EmptyDescription>
                {view === "favorites"
                  ? "Star the prompts you reach for most and they’ll live here."
                  : view === "mine"
                    ? "Prompts added here are shared with the whole studio. Use “Add a prompt” to share one."
                    : "Try a different word, or add the prompt you were looking for."}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        )}
      </div>

      <PromptWorkbench
        prompt={openPrompt}
        open={Boolean(openPrompt)}
        onOpenChange={(o) => (!o ? setParam("prompt", null) : null)}
        favorite={Boolean(openPrompt && favorites.includes(openPrompt.id))}
        onToggleFavorite={() => openPrompt && toggleFavorite(openPrompt.id)}
      />
    </div>
  )
}
