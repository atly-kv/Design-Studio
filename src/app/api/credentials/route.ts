import { asc } from "drizzle-orm"
import { newId, readBody, withViewer } from "@/lib/api"
import { CredentialInput, credential, db, requireAdmin, toItem, toRow } from "@/lib/credentials-server"

/** Everyone signed in can see the list. Passwords are never included. */
export const GET = withViewer(async () => {
  const rows = await db.select().from(credential).orderBy(asc(credential.name))
  return Response.json(rows.map(toItem))
})

export const POST = withViewer(async (request, viewer) => {
  requireAdmin(viewer)
  const input = await readBody(request, CredentialInput)
  const id = `cred-${newId()}`
  await db.insert(credential).values({ id, createdBy: viewer.id, ...toRow(input) })
  return Response.json({ id }, { status: 201 })
})
