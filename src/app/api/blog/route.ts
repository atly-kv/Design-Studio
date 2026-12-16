import { desc, eq, or } from "drizzle-orm"
import { db, schema } from "@/db"
import { newId, readBody, withViewer } from "@/lib/api"
import { PostInput, selectPosts, toPost } from "@/lib/blog-server"

const { blogPost: post } = schema

/**
 * Published posts for everyone, plus your own posts in any state. Reviewers
 * also see everything that's waiting for a decision.
 */
export const GET = withViewer(async (_request, viewer) => {
  const visible = viewer.isReviewer
    ? or(eq(post.status, "published"), eq(post.authorId, viewer.id), eq(post.status, "pending"))
    : or(eq(post.status, "published"), eq(post.authorId, viewer.id))
  const rows = await selectPosts().where(visible).orderBy(desc(post.createdAt))
  return Response.json(await Promise.all(rows.map((r) => toPost(r, viewer))))
})

/** Submit a post for review. */
export const POST = withViewer(async (request, viewer) => {
  const input = await readBody(request, PostInput)
  const id = `post-${newId()}`
  await db.insert(post).values({ id, authorId: viewer.id, status: "pending", ...input })
  const [row] = await selectPosts().where(eq(post.id, id))
  return Response.json(await toPost(row!, viewer), { status: 201 })
})
