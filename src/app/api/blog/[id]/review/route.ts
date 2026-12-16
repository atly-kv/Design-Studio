import { eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { blogLimits } from "@/data/blog"
import { HttpError, readBody, withViewer } from "@/lib/api"
import { selectPosts, toPost } from "@/lib/blog-server"

const { blogPost: post } = schema

const Put = z.object({
  decision: z.enum(["approve", "changes"]),
  note: z.string().trim().max(blogLimits.note.max, "Keep the note under 600 characters.").default(""),
})

/** Approve a post, or send it back with feedback. Reviewers only, never your own. */
export const PUT = withViewer<RouteContext<"/api/blog/[id]/review">>(
  async (request, viewer, { params }) => {
    const { id } = await params
    if (!viewer.isReviewer) throw new HttpError(403, "Only studio reviewers can do this.")
    const { decision, note } = await readBody(request, Put)
    if (decision === "changes" && note.length < 5)
      throw new HttpError(400, "Tell the author what to change (a sentence is enough).")

    const [row] = await db
      .select({ authorId: post.authorId, status: post.status })
      .from(post)
      .where(eq(post.id, id))
      .limit(1)
    if (!row) throw new HttpError(404, "That post was removed.")
    if (row.authorId === viewer.id)
      throw new HttpError(403, "You can't review your own post. Another reviewer will pick it up.")
    if (row.status !== "pending") throw new HttpError(409, "Someone already reviewed this post.")

    const now = new Date()
    await db
      .update(post)
      .set(
        decision === "approve"
          ? { status: "published", reviewerId: viewer.id, reviewNote: note || null, reviewedAt: now, publishedAt: now }
          : { status: "changes_requested", reviewerId: viewer.id, reviewNote: note, reviewedAt: now }
      )
      .where(eq(post.id, id))
    const [updated] = await selectPosts().where(eq(post.id, id))
    return Response.json(await toPost(updated!, viewer))
  }
)
