import { desc, eq, sql } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { sessionTopics, type SessionTopic } from "@/data/sessions"
import { newId, readBody, withViewer } from "@/lib/api"
import { limits, type Me, type Proposal } from "@/lib/api-types"

const { sessionProposal: proposal, proposalVote: vote, user } = schema

function selectProposals(viewer: Me) {
  return db
    .select({
      id: proposal.id,
      title: proposal.title,
      speaker: proposal.speaker,
      topic: proposal.topic,
      summary: proposal.summary,
      createdAt: proposal.createdAt,
      authorId: proposal.authorId,
      authorName: user.name,
      authorMemberId: user.memberId,
      authorImage: user.image,
      votes: sql<number>`(select count(*) from ${vote} where ${vote.proposalId} = ${proposal.id})`,
      voted: sql<number>`exists(select 1 from ${vote} where ${vote.proposalId} = ${proposal.id} and ${vote.userId} = ${viewer.id})`,
    })
    .from(proposal)
    .innerJoin(user, eq(user.id, proposal.authorId))
}

type Row = Awaited<ReturnType<typeof selectProposals>>[number]

function toProposal(row: Row, viewer: Me): Proposal {
  return {
    id: row.id,
    title: row.title,
    speaker: row.speaker,
    topic: row.topic as SessionTopic,
    summary: row.summary,
    createdAt: row.createdAt.getTime(),
    votes: Number(row.votes),
    voted: Boolean(row.voted),
    createdBy: {
      name: row.authorName,
      memberId: row.authorMemberId,
      image: row.authorImage,
    },
    canDelete: viewer.isAdmin || row.authorId === viewer.id,
  }
}

/** The whole ideas board, newest first (the client sorts by votes). */
export const GET = withViewer(async (_request, viewer) => {
  const rows = await selectProposals(viewer).orderBy(desc(proposal.createdAt))
  return Response.json(rows.map((r) => toProposal(r, viewer)))
})

const Post = z.object({
  title: z
    .string()
    .trim()
    .min(limits.proposalTitle.min, "Give the session a title (at least 4 characters).")
    .max(limits.proposalTitle.max, "Keep the title under 120 characters."),
  speaker: z
    .string()
    .trim()
    .min(limits.proposalSpeaker.min, "Who’s presenting? It can be you, or someone you’d love to hear from.")
    .max(limits.proposalSpeaker.max, "Keep the speaker name under 60 characters."),
  topic: z.enum(sessionTopics as [SessionTopic, ...SessionTopic[]], {
    error: "Pick the closest topic.",
  }),
  summary: z
    .string()
    .trim()
    .max(limits.proposalSummary.max, "Keep the summary under 600 characters.")
    .default(""),
})

/** Pitch a session idea. Your own idea starts with your vote. */
export const POST = withViewer(async (request, viewer) => {
  const input = await readBody(request, Post)
  const id = `proposal-${newId()}`
  await db.batch([
    db.insert(proposal).values({ id, authorId: viewer.id, ...input }),
    db.insert(vote).values({ proposalId: id, userId: viewer.id }),
  ])
  const [row] = await selectProposals(viewer).where(eq(proposal.id, id))
  return Response.json(toProposal(row!, viewer), { status: 201 })
})
