import type { Prompt, PromptCategoryId } from "@/data/prompts"
import type { SessionTopic } from "@/data/sessions"
import type { BlogCategory, BlogStatus } from "@/data/blog"

/** Shapes returned by `/api/*`, shared by route handlers and SWR hooks. */

export type Me = {
  id: string
  name: string
  email: string
  image: string | null
  /** Person in `src/data/team.ts` this account belongs to, if linked. */
  memberId: string | null
  isAdmin: boolean
  /** Can approve or send back blog posts. */
  isReviewer: boolean
}

export type PersonRef = {
  name: string
  memberId: string | null
  image: string | null
}

export type SharedPrompt = Prompt & {
  custom: true
  category: PromptCategoryId
  createdBy: PersonRef
  createdAt: number
  canDelete: boolean
}

export type Proposal = {
  id: string
  title: string
  /** A team member id, or a free-text guest name. */
  speaker: string
  topic: SessionTopic
  summary: string
  createdAt: number
  votes: number
  voted: boolean
  createdBy: PersonRef
  canDelete: boolean
}

export type BlogPostItem = {
  id: string
  title: string
  category: BlogCategory
  summary: string
  body: string
  status: BlogStatus
  author: PersonRef
  reviewer: PersonRef | null
  reviewNote: string | null
  createdAt: number
  publishedAt: number | null
  isMine: boolean
  /** Reviewer who isn't the author, on a post still waiting. */
  canReview: boolean
  canEdit: boolean
  canDelete: boolean
}

export const limits = {
  promptTitle: { min: 3, max: 80 },
  promptBody: { min: 20, max: 4000 },
  proposalTitle: { min: 4, max: 120 },
  proposalSpeaker: { min: 2, max: 60 },
  proposalSummary: { max: 600 },
} as const
