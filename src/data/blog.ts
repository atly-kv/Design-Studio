export const blogCategories = [
  "Design",
  "AI",
  "Process",
  "Tools",
  "Motion",
  "Career",
  "Culture",
] as const
export type BlogCategory = (typeof blogCategories)[number]

export type BlogStatus = "pending" | "changes_requested" | "published"

export const blogStatusLabel: Record<BlogStatus, string> = {
  pending: "Waiting for review",
  changes_requested: "Changes requested",
  published: "Published",
}

/**
 * Team members who review blog posts before they go live (member ids from
 * `team.ts`). Everyone can submit; only these people can approve or send a
 * post back. Nobody can review their own post, so keep at least two.
 *
 * Placeholder: swap in whoever the studio picks.
 */
export const blogReviewerIds = ["girish-s", "nandu-ku"]

export const blogLimits = {
  title: { min: 5, max: 120 },
  summary: { min: 20, max: 280 },
  body: { min: 200, max: 20000 },
  note: { max: 600 },
} as const

/** Rough reading time in minutes. */
export function readingMinutes(body: string) {
  return Math.max(1, Math.round(body.trim().split(/\s+/).length / 200))
}
