import { z } from "zod"
import { db, schema } from "@/db"
import { encryptSecret } from "@/lib/vault"
import { HttpError } from "@/lib/api"
import type { Me } from "@/lib/api-types"

const { credential } = schema

export const CredentialInput = z.object({
  name: z.string().trim().min(1, "Give it a name.").max(80),
  category: z.string().trim().max(40).optional().or(z.literal("")),
  url: z.string().trim().max(300).optional().or(z.literal("")),
  username: z.string().trim().max(200).optional().or(z.literal("")),
  password: z.string().max(500).optional().or(z.literal("")),
  plan: z.string().trim().max(120).optional().or(z.literal("")),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
})
export type CredentialInput = z.infer<typeof CredentialInput>

export function requireAdmin(viewer: Me) {
  if (!viewer.isAdmin) throw new HttpError(403, "Only studio admins can change logins.")
}

const blank = (v?: string) => (v && v.length ? v : null)

export function toRow(input: CredentialInput) {
  return {
    name: input.name,
    category: blank(input.category),
    url: blank(input.url),
    username: blank(input.username),
    plan: blank(input.plan),
    notes: blank(input.notes),
    passwordEnc: input.password ? encryptSecret(input.password) : null,
  }
}

/** The list shape: never includes the password, only whether one is stored. */
export function toItem(row: typeof credential.$inferSelect) {
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    url: row.url,
    username: row.username,
    plan: row.plan,
    notes: row.notes,
    hasPassword: Boolean(row.passwordEnc),
  }
}

export { db, credential }
