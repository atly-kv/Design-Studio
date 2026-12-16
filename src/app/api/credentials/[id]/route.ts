import { eq } from "drizzle-orm"
import { HttpError, readBody, withViewer } from "@/lib/api"
import { CredentialInput, credential, db, requireAdmin, toRow } from "@/lib/credentials-server"

export const PATCH = withViewer(async (request, viewer, ctx: RouteContext<"/api/credentials/[id]">) => {
  requireAdmin(viewer)
  const { id } = await ctx.params
  const input = await readBody(request, CredentialInput)
  const row = toRow(input)
  // an empty password field on edit means "keep the current one"
  const { passwordEnc, ...rest } = row
  const res = await db
    .update(credential)
    .set(input.password ? { ...rest, passwordEnc } : rest)
    .where(eq(credential.id, id))
    .returning({ id: credential.id })
  if (!res.length) throw new HttpError(404, "That login no longer exists.")
  return Response.json({ id })
})

export const DELETE = withViewer(async (_request, viewer, ctx: RouteContext<"/api/credentials/[id]">) => {
  requireAdmin(viewer)
  const { id } = await ctx.params
  await db.delete(credential).where(eq(credential.id, id))
  return new Response(null, { status: 204 })
})
