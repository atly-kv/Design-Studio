import { eq } from "drizzle-orm"
import { db, schema } from "@/db"
import { HttpError, readBody, withViewer } from "@/lib/api"
import { PostInput, selectPosts, toPost } from "@/lib/blog-server"

const { blogPost: post } = schema

/** Edit your own post and send it back for review. */
export const PATCH = withViewer<RouteContext<"/api/blog/[id]">>(
  async (request, viewer, { params }) => {
    const { id } = await params
    const input = await readBody(request, PostInput)
    const [row] = await db
      .select({ authorId: post.authorId, status: post.status })
      .from(post)
      .where(eq(post.id, id))
      .limit(1)
    if (!row) throw new HttpError(404, "That post was removed.")
    // Admins can fix any post, in any state, without sending it back to review.
    if (viewer.isAdmin) {
      await db.update(post).set(input).where(eq(post.id, id))
    } else {
      if (row.authorId !== viewer.id) throw new HttpError(403, "Only the author can edit this post.")
      if (row.status === "published")
        throw new HttpError(409, "Published posts can't be edited. Ask a reviewer to unpublish it first.")
      await db
        .update(post)
        .set({ ...input, status: "pending", reviewNote: null, reviewerId: null, reviewedAt: null })
        .where(eq(post.id, id))
    }
    const [updated] = await selectPosts().where(eq(post.id, id))
    return Response.json(await toPost(updated!, viewer))
  }
)

/** Remove a post. Author or admin only. */
export const DELETE = withViewer<RouteContext<"/api/blog/[id]">>(
  async (_request, viewer, { params }) => {
    const { id } = await params
    const [row] = await db
      .select({ authorId: post.authorId })
      .from(post)
      .where(eq(post.id, id))
      .limit(1)
    if (!row) throw new HttpError(404, "That post was already removed.")
    if (row.authorId !== viewer.id && !viewer.isAdmin)
      throw new HttpError(403, "Only the author can remove this post.")
    await db.delete(post).where(eq(post.id, id))
    return new Response(null, { status: 204 })
  }
)
