import { eq } from "drizzle-orm"
import { db, schema } from "@/db"
import { HttpError, withViewer } from "@/lib/api"

const { customPrompt: prompt, promptFavorite: favorite } = schema

/** Remove a studio prompt. Only its author or an admin can. */
export const DELETE = withViewer<RouteContext<"/api/prompts/[id]">>(
  async (_request, viewer, { params }) => {
    const { id } = await params
    const [row] = await db
      .select({ authorId: prompt.authorId })
      .from(prompt)
      .where(eq(prompt.id, id))
      .limit(1)
    if (!row) throw new HttpError(404, "That prompt was already removed.")
    if (row.authorId !== viewer.id && !viewer.isAdmin)
      throw new HttpError(403, "Only the person who added this prompt can remove it.")

    await db.batch([
      db.delete(favorite).where(eq(favorite.promptId, id)),
      db.delete(prompt).where(eq(prompt.id, id)),
    ])
    return new Response(null, { status: 204 })
  }
)
