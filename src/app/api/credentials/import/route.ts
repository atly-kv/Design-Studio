import { z } from "zod"
import { newId, readBody, withViewer } from "@/lib/api"
import { CredentialInput, credential, db, requireAdmin, toRow } from "@/lib/credentials-server"

const Body = z.object({ rows: z.array(CredentialInput).min(1).max(500) })

/** Bulk import, used by the CSV upload. Admin only. */
export const POST = withViewer(async (request, viewer) => {
  requireAdmin(viewer)
  const { rows } = await readBody(request, Body)
  await db
    .insert(credential)
    .values(rows.map((r) => ({ id: `cred-${newId()}`, createdBy: viewer.id, ...toRow(r) })))
  return Response.json({ imported: rows.length }, { status: 201 })
})
