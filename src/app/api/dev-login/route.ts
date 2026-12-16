import { createHmac } from "node:crypto"
import { eq } from "drizzle-orm"
import { APIError } from "better-auth/api"
import { z } from "zod"
import { db, schema } from "@/db"
import { getMember } from "@/data/team"
import { auth } from "@/lib/auth"
import { DEV_EMAIL_DOMAIN, devLoginEnabled } from "@/lib/auth-config"
import { HttpError, jsonError, readBody } from "@/lib/api"

const Body = z.object({ memberId: z.string().min(1).max(64) })

/**
 * Development only: sign in as a teammate without Google. Each teammate gets a
 * local account at `<member-id>@dev.kv.local` whose password is derived from
 * the auth secret, so nobody types or stores one. Returns 404 in production.
 */
export async function POST(request: Request) {
  if (!devLoginEnabled) return jsonError(404, "Not found.")

  try {
    const { memberId } = await readBody(request, Body)
    const member = getMember(memberId)
    if (!member) return jsonError(400, "Pick someone from the team.")

    const email = `${member.id}@${DEV_EMAIL_DOMAIN}`
    const password = createHmac("sha256", process.env.BETTER_AUTH_SECRET ?? "kv-dev")
      .update(email)
      .digest("hex")

    const [existing] = await db
      .select({ id: schema.user.id })
      .from(schema.user)
      .where(eq(schema.user.email, email))
      .limit(1)

    // `nextCookies()` copies the session cookie onto this response.
    if (existing) {
      await auth.api.signInEmail({ body: { email, password }, headers: request.headers })
    } else {
      await auth.api.signUpEmail({
        body: { email, password, name: member.name },
        headers: request.headers,
      })
    }
    return Response.json({ ok: true })
  } catch (error) {
    if (error instanceof HttpError) return jsonError(error.status, error.message)
    if (error instanceof z.ZodError) return jsonError(400, "Pick someone from the team.")
    if (error instanceof APIError) return jsonError(error.statusCode, error.message)
    throw error
  }
}
