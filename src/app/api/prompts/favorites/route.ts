import { and, asc, eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { readBody, withViewer } from "@/lib/api"

const { promptFavorite: favorite } = schema

async function idsFor(userId: string) {
  const rows = await db
    .select({ promptId: favorite.promptId })
    .from(favorite)
    .where(eq(favorite.userId, userId))
    .orderBy(asc(favorite.createdAt))
  return rows.map((r) => r.promptId)
}

export const GET = withViewer(async (_request, viewer) =>
  Response.json({ ids: await idsFor(viewer.id) })
)

const Post = z.object({
  promptId: z.string().min(1).max(64),
  favorite: z.boolean(),
})

/** Star or unstar a prompt. */
export const POST = withViewer(async (request, viewer) => {
  const { promptId, favorite: on } = await readBody(request, Post)
  if (on) {
    await db
      .insert(favorite)
      .values({ userId: viewer.id, promptId })
      .onConflictDoNothing()
  } else {
    await db
      .delete(favorite)
      .where(and(eq(favorite.userId, viewer.id), eq(favorite.promptId, promptId)))
  }
  return Response.json({ ids: await idsFor(viewer.id) })
})
