import { asc } from "drizzle-orm"
import { db, schema } from "@/db"
import { newId, readBody, withViewer } from "@/lib/api"
import { SkillInput, requireAdmin } from "@/lib/skills-server"

const { skill } = schema

export const GET = withViewer(async () => {
  const rows = await db.select().from(skill).orderBy(asc(skill.position), asc(skill.name))
  return Response.json(
    rows.map(({ id, name, platform, kind, phase, summary, designUse, starter }) => ({
      id, name, platform, kind, phase, summary, designUse, starter,
    }))
  )
})

export const POST = withViewer(async (request, viewer) => {
  requireAdmin(viewer)
  const input = await readBody(request, SkillInput)
  const id = newId()
  await db.insert(skill).values({ id, ...input, position: Date.now() })
  return Response.json({ id, ...input }, { status: 201 })
})
