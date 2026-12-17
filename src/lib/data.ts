"use client"

import * as React from "react"
import useSWR from "swr"
import { toast } from "sonner"
import { getMember, type TeamMember } from "@/data/team"
import type { PromptCategoryId } from "@/data/prompts"
import type { SessionTopic } from "@/data/sessions"
import { api } from "@/lib/fetcher"
import type { BlogCategory } from "@/data/blog"
import type { BlogPostItem, Me, Proposal, SharedPrompt } from "@/lib/api-types"

/**
 * Client data hooks backed by `/api/*`. Each returns `undefined` data until
 * the first response (including during server rendering), applies changes
 * optimistically, and rolls back with a toast if the server says no.
 */

function reportError(error: unknown) {
  toast.error(error instanceof Error ? error.message : "Something went wrong. Try again.")
}

/* ---------- Signed-in person ---------- */

const VIEW_AS_KEY = "kv-view-as-member"
const viewAsListeners = new Set<() => void>()

function subscribeViewAs(cb: () => void) {
  viewAsListeners.add(cb)
  window.addEventListener("storage", cb)
  return () => {
    viewAsListeners.delete(cb)
    window.removeEventListener("storage", cb)
  }
}

export function setViewAsMember(on: boolean) {
  if (on) window.localStorage.setItem(VIEW_AS_KEY, "1")
  else window.localStorage.removeItem(VIEW_AS_KEY)
  viewAsListeners.forEach((cb) => cb())
}

/** Admins can preview the portal exactly as an ordinary member sees it. */
export function useViewAsMember() {
  return React.useSyncExternalStore(
    subscribeViewAs,
    () => window.localStorage.getItem(VIEW_AS_KEY) === "1",
    () => false
  )
}

export function useMe() {
  const { data: raw, isLoading, mutate } = useSWR<Me>("/api/me")
  const viewAsMember = useViewAsMember()
  // Preview only: the server still checks the real role on every request.
  const data = raw && raw.isAdmin && viewAsMember ? { ...raw, isAdmin: false } : raw
  const realAdmin = Boolean(raw?.isAdmin)
  const member: TeamMember | undefined = data?.memberId ? getMember(data.memberId) : undefined

  async function linkMember(memberId: string | null) {
    if (!data) return false
    try {
      await mutate(api<Me>("/api/me", { method: "PATCH", json: { memberId } }), {
        optimisticData: { ...data, memberId },
        rollbackOnError: true,
        revalidate: false,
      })
      return true
    } catch (error) {
      reportError(error)
      return false
    }
  }

  return { me: data, member, isLoading, linkMember, realAdmin, viewAsMember }
}

/* ---------- Onboarding checklist (personal) ---------- */

export function useOnboarding() {
  const { data, isLoading, mutate } = useSWR<{ done: string[] }>("/api/onboarding")

  async function setItem(itemId: string, done: boolean) {
    const current = data?.done ?? []
    const optimistic = done
      ? Array.from(new Set([...current, itemId]))
      : current.filter((id) => id !== itemId)
    try {
      await mutate(
        api<{ done: string[] }>("/api/onboarding", { method: "POST", json: { itemId, done } }),
        { optimisticData: { done: optimistic }, rollbackOnError: true, revalidate: false }
      )
      return true
    } catch (error) {
      reportError(error)
      return false
    }
  }

  async function reset() {
    try {
      await mutate(api<{ done: string[] }>("/api/onboarding", { method: "DELETE" }), {
        optimisticData: { done: [] },
        rollbackOnError: true,
        revalidate: false,
      })
    } catch (error) {
      reportError(error)
    }
  }

  return { done: data?.done, isLoading, setItem, reset }
}

/* ---------- Prompt favourites (personal) ---------- */

export function useFavorites() {
  const { data, mutate } = useSWR<{ ids: string[] }>("/api/prompts/favorites")
  const ids = data?.ids

  async function toggle(promptId: string) {
    const current = ids ?? []
    const favorite = !current.includes(promptId)
    try {
      await mutate(
        api<{ ids: string[] }>("/api/prompts/favorites", {
          method: "POST",
          json: { promptId, favorite },
        }),
        {
          optimisticData: {
            ids: favorite ? [...current, promptId] : current.filter((id) => id !== promptId),
          },
          rollbackOnError: true,
          revalidate: false,
        }
      )
      return favorite
    } catch (error) {
      reportError(error)
      return !favorite
    }
  }

  return { ids, toggle }
}

/* ---------- Studio prompts (shared) ---------- */

export type NewPrompt = { title: string; category: PromptCategoryId; body: string }

export function useSharedPrompts() {
  const { data, isLoading, mutate } = useSWR<SharedPrompt[]>("/api/prompts")

  async function add(input: NewPrompt) {
    try {
      const created = await api<SharedPrompt>("/api/prompts", { method: "POST", json: input })
      await mutate((list = []) => [created, ...list.filter((p) => p.id !== created.id)], {
        revalidate: false,
      })
      return created
    } catch (error) {
      reportError(error)
      return null
    }
  }

  async function remove(id: string) {
    try {
      await mutate(
        async (list = []) => {
          await api(`/api/prompts/${encodeURIComponent(id)}`, { method: "DELETE" })
          return list.filter((p) => p.id !== id)
        },
        {
          optimisticData: (list = []) => list.filter((p) => p.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      )
      return true
    } catch (error) {
      reportError(error)
      return false
    }
  }

  return { prompts: data, isLoading, add, remove }
}

/* ---------- Session ideas board (shared) ---------- */

export type NewProposal = { title: string; speaker: string; topic: SessionTopic; summary: string }

export function useProposals() {
  const { data, isLoading, mutate } = useSWR<Proposal[]>("/api/proposals", {
    // Ideas and votes come from the whole team, so keep them reasonably fresh.
    refreshInterval: 60_000,
  })

  async function propose(input: NewProposal) {
    try {
      const created = await api<Proposal>("/api/proposals", { method: "POST", json: input })
      await mutate((list = []) => [created, ...list.filter((p) => p.id !== created.id)], {
        revalidate: false,
      })
      return created
    } catch (error) {
      reportError(error)
      return null
    }
  }

  async function remove(id: string) {
    try {
      await mutate(
        async (list = []) => {
          await api(`/api/proposals/${encodeURIComponent(id)}`, { method: "DELETE" })
          return list.filter((p) => p.id !== id)
        },
        {
          optimisticData: (list = []) => list.filter((p) => p.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      )
      return true
    } catch (error) {
      reportError(error)
      return false
    }
  }

  async function vote(id: string, voted: boolean) {
    const patch = (list: Proposal[] = [], votes?: number) =>
      list.map((p) =>
        p.id === id
          ? { ...p, voted, votes: votes ?? Math.max(0, p.votes + (voted ? 1 : -1)) }
          : p
      )
    try {
      await mutate(
        async (list = []) => {
          const res = await api<{ votes: number; voted: boolean }>(
            `/api/proposals/${encodeURIComponent(id)}/vote`,
            { method: "PUT", json: { voted } }
          )
          return patch(list, res.votes)
        },
        { optimisticData: (list) => patch(list), rollbackOnError: true, revalidate: false }
      )
    } catch (error) {
      reportError(error)
    }
  }

  return { proposals: data, isLoading, propose, remove, vote }
}

/* ---------- Blog (shared, reviewed before publishing) ---------- */

export type NewBlogPost = { title: string; category: BlogCategory; summary: string; body: string }

export function useBlog() {
  const { data, isLoading, mutate } = useSWR<BlogPostItem[]>("/api/blog", {
    refreshInterval: 60_000,
  })

  const upsert = (post: BlogPostItem) =>
    mutate((list = []) => [post, ...list.filter((p) => p.id !== post.id)], { revalidate: false })

  async function submit(input: NewBlogPost) {
    try {
      const created = await api<BlogPostItem>("/api/blog", { method: "POST", json: input })
      await upsert(created)
      return created
    } catch (error) {
      reportError(error)
      return null
    }
  }

  async function edit(id: string, input: NewBlogPost) {
    try {
      const updated = await api<BlogPostItem>(`/api/blog/${encodeURIComponent(id)}`, {
        method: "PATCH",
        json: input,
      })
      await mutate((list = []) => list.map((p) => (p.id === id ? updated : p)), { revalidate: false })
      return updated
    } catch (error) {
      reportError(error)
      return null
    }
  }

  async function review(id: string, decision: "approve" | "changes", note: string) {
    try {
      const updated = await api<BlogPostItem>(`/api/blog/${encodeURIComponent(id)}/review`, {
        method: "PUT",
        json: { decision, note },
      })
      await mutate((list = []) => list.map((p) => (p.id === id ? updated : p)), { revalidate: false })
      return updated
    } catch (error) {
      reportError(error)
      return null
    }
  }

  async function remove(id: string) {
    try {
      await mutate(
        async (list = []) => {
          await api(`/api/blog/${encodeURIComponent(id)}`, { method: "DELETE" })
          return list.filter((p) => p.id !== id)
        },
        {
          optimisticData: (list = []) => list.filter((p) => p.id !== id),
          rollbackOnError: true,
          revalidate: false,
        }
      )
      return true
    } catch (error) {
      reportError(error)
      return false
    }
  }

  return { posts: data, isLoading, submit, edit, review, remove }
}

/* ---------- Skills (admins edit them) ---------- */

import { skills as staticSkills, type StudioSkill } from "@/data/skills"

export function useSkills() {
  const { data, mutate } = useSWR<StudioSkill[]>("/api/skills", { fallbackData: staticSkills })
  return { skills: data ?? staticSkills, mutate }
}
