import { and, count, eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { HttpError, readBody, withViewer } from "@/lib/api"

const { sessionProposal: proposal, proposalVote: vote } = schema

const Put = z.object({ voted: z.boolean() })

/** Set your vote on an idea. Idempotent: send the state you want. */
export const PUT = withViewer<RouteContext<"/api/proposals/[id]/vote">>(
  async (request, viewer, { params }) => {
    const { id } = await params
    const { voted } = await readBody(request, Put)

    const [exists] = await db
      .select({ id: proposal.id })
      .from(proposal)
      .where(eq(proposal.id, id))
      .limit(1)
    if (!exists) throw new HttpError(404, "That idea was removed.")

    if (voted) {
      await db.insert(vote).values({ proposalId: id, userId: viewer.id }).onConflictDoNothing()
    } else {
      await db.delete(vote).where(and(eq(vote.proposalId, id), eq(vote.userId, viewer.id)))
    }

    const [{ votes }] = await db
      .select({ votes: count() })
      .from(vote)
      .where(eq(vote.proposalId, id))
    return Response.json({ votes, voted })
  }
)
