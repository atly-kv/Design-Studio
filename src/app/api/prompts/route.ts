import { desc, eq } from "drizzle-orm"
import { z } from "zod"
import { db, schema } from "@/db"
import { promptCategories, type PromptCategoryId } from "@/data/prompts"
import { newId, readBody, withViewer } from "@/lib/api"
import { limits, type Me, type SharedPrompt } from "@/lib/api-types"

const { customPrompt: prompt, user } = schema

const categoryIds = promptCategories.map((c) => c.id) as [PromptCategoryId, ...PromptCategoryId[]]

function toSharedPrompt(
  row: {
    id: string
    category: string
    title: string
    body: string
    createdAt: Date
    authorId: string
    authorName: string
    authorMemberId: string | null
    authorImage: string | null
  },
  viewer: Me
): SharedPrompt {
  return {
    id: row.id,
    category: row.category as PromptCategoryId,
    title: row.title,
    body: row.body,
    custom: true,
    createdAt: row.createdAt.getTime(),
    createdBy: {
      name: row.authorName,
      memberId: row.authorMemberId,
      image: row.authorImage,
    },
    canDelete: viewer.isAdmin || row.authorId === viewer.id,
  }
}

const columns = {
  id: prompt.id,
  category: prompt.category,
  title: prompt.title,
  body: prompt.body,
  createdAt: prompt.createdAt,
  authorId: prompt.authorId,
  authorName: user.name,
  authorMemberId: user.memberId,
  authorImage: user.image,
}

/** Every prompt the studio has added, newest first. */
export const GET = withViewer(async (_request, viewer) => {
  const rows = await db
    .select(columns)
    .from(prompt)
    .innerJoin(user, eq(user.id, prompt.authorId))
    .orderBy(desc(prompt.createdAt))
  return Response.json(rows.map((r) => toSharedPrompt(r, viewer)))
})

const Post = z.object({
  title: z
    .string()
    .trim()
    .min(limits.promptTitle.min, "Add a short, descriptive title.")
    .max(limits.promptTitle.max, "Keep the title under 80 characters."),
  category: z.enum(categoryIds, { error: "Pick the design phase this prompt helps with." }),
  body: z
    .string()
    .trim()
    .min(limits.promptBody.min, "Write the prompt (at least 20 characters).")
    .max(limits.promptBody.max, "Keep the prompt under 4,000 characters."),
})

/** Share a prompt with the whole studio. */
export const POST = withViewer(async (request, viewer) => {
  const input = await readBody(request, Post)
  const id = `custom-${newId()}`
  await db.insert(prompt).values({ id, authorId: viewer.id, ...input })
  const [row] = await db
    .select(columns)
    .from(prompt)
    .innerJoin(user, eq(user.id, prompt.authorId))
    .where(eq(prompt.id, id))
  return Response.json(toSharedPrompt(row!, viewer), { status: 201 })
})
