import { and, eq, ne } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { getMember } from "@/data/team"
import { HttpError, readBody, withViewer } from "@/lib/api"

export const GET = withViewer(async (_request, viewer) => Response.json(viewer))

const Patch = z.object({
  memberId: z.string().max(64).nullable(),
})

/** Link (or unlink) the signed-in account to a person in the team directory. */
export const PATCH = withViewer(async (request, viewer) => {
  const { memberId } = await readBody(request, Patch)

  if (memberId) {
    if (!getMember(memberId)) throw new HttpError(400, "That person isn’t in the team directory.")
    const [taken] = await db
      .select({ id: schema.user.id })
      .from(schema.user)
      .where(and(eq(schema.user.memberId, memberId), ne(schema.user.id, viewer.id)))
      .limit(1)
    if (taken) throw new HttpError(409, "Someone has already claimed that profile.")
  }

  await db.update(schema.user).set({ memberId }).where(eq(schema.user.id, viewer.id))
  return Response.json({ ...viewer, memberId })
})
