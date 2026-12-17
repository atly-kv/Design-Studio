import { eq } from "drizzle-orm"
import { db, schema } from "@/db"
import { HttpError, readBody, withViewer } from "@/lib/api"
import { SkillInput, requireAdmin } from "@/lib/skills-server"

const { skill } = schema

export const PATCH = withViewer(async (request, viewer, ctx: RouteContext<"/api/skills/[id]">) => {
  requireAdmin(viewer)
  const { id } = await ctx.params
  const input = await readBody(request, SkillInput)
  const res = await db.update(skill).set(input).where(eq(skill.id, id)).returning({ id: skill.id })
  if (!res.length) throw new HttpError(404, "That skill no longer exists.")
  return Response.json({ id, ...input })
})

export const DELETE = withViewer(async (_request, viewer, ctx: RouteContext<"/api/skills/[id]">) => {
  requireAdmin(viewer)
  const { id } = await ctx.params
  await db.delete(skill).where(eq(skill.id, id))
  return new Response(null, { status: 204 })
})
