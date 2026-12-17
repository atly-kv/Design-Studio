import { eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { blogCategories, blogLimits, type BlogCategory, type BlogStatus } from "@/data/blog"
import type { BlogPostItem, Me } from "@/lib/api-types"

const { blogPost: post, user } = schema

export function selectPosts() {
  return db
    .select({
      id: post.id,
      title: post.title,
      category: post.category,
      summary: post.summary,
      body: post.body,
      status: post.status,
      authorId: post.authorId,
      reviewNote: post.reviewNote,
      createdAt: post.createdAt,
      publishedAt: post.publishedAt,
      authorName: user.name,
      authorMemberId: user.memberId,
      authorImage: user.image,
      reviewerId: post.reviewerId,
    })
    .from(post)
    .innerJoin(user, eq(user.id, post.authorId))
}

type Row = Awaited<ReturnType<typeof selectPosts>>[number]

export async function toPost(row: Row, viewer: Me): Promise<BlogPostItem> {
  let reviewerRef: BlogPostItem["reviewer"] = null
  if (row.reviewerId) {
    const [r] = await db
      .select({ name: user.name, memberId: user.memberId, image: user.image })
      .from(user)
      .where(eq(user.id, row.reviewerId))
      .limit(1)
    if (r) reviewerRef = r
  }
  const status = row.status as BlogStatus
  const isMine = row.authorId === viewer.id
  return {
    id: row.id,
    title: row.title,
    category: row.category as BlogCategory,
    summary: row.summary,
    body: row.body,
    status,
    author: { name: row.authorName, memberId: row.authorMemberId, image: row.authorImage },
    reviewer: reviewerRef,
    reviewNote: row.reviewNote,
    createdAt: row.createdAt.getTime(),
    publishedAt: row.publishedAt ? row.publishedAt.getTime() : null,
    isMine,
    canReview: viewer.isReviewer && !isMine && status === "pending",
    canEdit: viewer.isAdmin || (isMine && status !== "published"),
    canDelete: viewer.isAdmin || isMine,
  }
}

export const PostInput = z.object({
  title: z
    .string()
    .trim()
    .min(blogLimits.title.min, "Give the post a title (at least 5 characters).")
    .max(blogLimits.title.max, "Keep the title under 120 characters."),
  category: z.enum(blogCategories, { error: "Pick the closest category." }),
  summary: z
    .string()
    .trim()
    .min(blogLimits.summary.min, "Add a short summary (at least 20 characters).")
    .max(blogLimits.summary.max, "Keep the summary under 280 characters."),
  body: z
    .string()
    .trim()
    .min(blogLimits.body.min, "That's a bit short. Write at least a few paragraphs (200 characters).")
    .max(blogLimits.body.max, "That's very long. Keep it under 20,000 characters."),
})

