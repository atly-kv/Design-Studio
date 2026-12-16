import { z } from "zod"
import { auth } from "@/lib/auth"
import { isAdminEmail } from "@/lib/auth-config"
import { blogReviewerIds } from "@/data/blog"
import type { Me } from "@/lib/api-types"

/** Helpers for `/api/*` route handlers. Server-only. */

export class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string
  ) {
    super(message)
  }
}

export function jsonError(status: number, error: string) {
  return Response.json({ error }, { status })
}

export async function getViewer(request: Request): Promise<Me | null> {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session) return null
  const { user } = session
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    image: user.image ?? null,
    memberId: user.memberId ?? null,
    isAdmin: isAdminEmail(user.email),
    isReviewer: Boolean(user.memberId && blogReviewerIds.includes(user.memberId)),
  }
}

/**
 * Wraps a route handler so it only runs for a signed-in person, and turns
 * validation failures into 400s instead of 500s.
 */
export function withViewer<Context = unknown>(
  handler: (request: Request, viewer: Me, context: Context) => Promise<Response>
) {
  return async (request: Request, context: Context) => {
    const viewer = await getViewer(request)
    if (!viewer) return jsonError(401, "Sign in to continue.")
    try {
      return await handler(request, viewer, context)
    } catch (error) {
      if (error instanceof HttpError) return jsonError(error.status, error.message)
      if (error instanceof z.ZodError)
        return jsonError(400, error.issues[0]?.message ?? "That request isn’t valid.")
      throw error
    }
  }
}

export async function readBody<T extends z.ZodType>(request: Request, schema: T) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    throw new HttpError(400, "Send a JSON body.")
  }
  return schema.parse(body) as z.infer<T>
}

export const newId = () => crypto.randomUUID()
