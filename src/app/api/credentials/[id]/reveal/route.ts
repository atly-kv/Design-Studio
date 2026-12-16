import { eq } from "drizzle-orm"
import { HttpError, withViewer } from "@/lib/api"
import { credential, db } from "@/lib/credentials-server"
import { decryptSecret } from "@/lib/vault"

/** Returns one password, only when asked, only to a signed-in person. */
export const GET = withViewer(async (_request, _viewer, ctx: RouteContext<"/api/credentials/[id]/reveal">) => {
  const { id } = await ctx.params
  const [row] = await db.select().from(credential).where(eq(credential.id, id))
  if (!row?.passwordEnc) throw new HttpError(404, "No password stored for this login.")
  return Response.json(
    { password: decryptSecret(row.passwordEnc) },
    { headers: { "Cache-Control": "no-store" } }
  )
})
