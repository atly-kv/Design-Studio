import { eq } from "drizzle-orm"
import { db, schema } from "@/db"
import { HttpError, withViewer } from "@/lib/api"

const { sessionProposal: proposal } = schema

/** Remove a session idea (its votes go with it). Author or admin only. */
export const DELETE = withViewer<RouteContext<"/api/proposals/[id]">>(
  async (_request, viewer, { params }) => {
    const { id } = await params
    const [row] = await db
      .select({ authorId: proposal.authorId })
      .from(proposal)
      .where(eq(proposal.id, id))
      .limit(1)
    if (!row) throw new HttpError(404, "That idea was already removed.")
    if (row.authorId !== viewer.id && !viewer.isAdmin)
      throw new HttpError(403, "Only the person who proposed this can remove it.")

    await db.delete(proposal).where(eq(proposal.id, id))
    return new Response(null, { status: 204 })
  }
)
