import { and, eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { onboardingItemIds } from "@/data/onboarding"
import { readBody, withViewer } from "@/lib/api"

const { onboardingProgress: progress } = schema

async function doneFor(userId: string) {
  const rows = await db
    .select({ itemId: progress.itemId })
    .from(progress)
    .where(eq(progress.userId, userId))
  const done = new Set(rows.map((r) => r.itemId))
  // Keep checklist order, and drop items that were removed from the checklist.
  return onboardingItemIds.filter((id) => done.has(id))
}

export const GET = withViewer(async (_request, viewer) =>
  Response.json({ done: await doneFor(viewer.id) })
)

const Post = z.object({
  itemId: z.enum(onboardingItemIds as [string, ...string[]], {
    error: "That checklist item doesn’t exist.",
  }),
  done: z.boolean(),
})

/** Tick or untick one checklist item. */
export const POST = withViewer(async (request, viewer) => {
  const { itemId, done } = await readBody(request, Post)
  if (done) {
    await db
      .insert(progress)
      .values({ userId: viewer.id, itemId })
      .onConflictDoNothing()
  } else {
    await db
      .delete(progress)
      .where(and(eq(progress.userId, viewer.id), eq(progress.itemId, itemId)))
  }
  return Response.json({ done: await doneFor(viewer.id) })
})

/** Start the checklist over. */
export const DELETE = withViewer(async (_request, viewer) => {
  await db.delete(progress).where(eq(progress.userId, viewer.id))
  return Response.json({ done: [] })
})
