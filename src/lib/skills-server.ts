import { z } from "zod"
import { HttpError } from "@/lib/api"
import type { Me } from "@/lib/api-types"

export const SkillInput = z.object({
  name: z.string().trim().min(1, "Give it a name.").max(80),
  platform: z.enum(["claude", "chatgpt"]),
  kind: z.enum(["Skill", "Feature", "Connector"]),
  phase: z.enum(["Ideate", "Create", "Validate"]),
  summary: z.string().trim().min(1, "Add a one-line summary.").max(300),
  designUse: z.string().trim().min(1, "Say how designers would use it.").max(400),
  starter: z.string().trim().min(1, "Add a starter message.").max(800),
})
export type SkillInput = z.infer<typeof SkillInput>

export function requireAdmin(viewer: Me) {
  if (!viewer.isAdmin) throw new HttpError(403, "Only studio admins can change skills.")
}
