import { betterAuth } from "better-auth"
import { APIError } from "better-auth/api"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { nextCookies } from "better-auth/next-js"
import { eq } from "drizzle-orm"
import { db, schema } from "@/db"
import { team } from "@/data/team"
import {
  allowedEmailDomains,
  devLoginEnabled,
  googleConfigured,
  isAllowedEmail,
} from "@/lib/auth-config"

const normalise = (name: string) =>
  name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean)

/**
 * Best-effort match of a Google profile name to a person in `team.ts`, so most
 * people land already linked to their profile. Every word of the team name
 * (initials ignored) must appear in the account name; the most specific match
 * wins and ties are left for the person to pick in the sidebar.
 */
function guessMemberId(name: string) {
  const words = new Set(normalise(name))
  let best: { id: string; score: number } | null = null
  let tied = false
  for (const m of team) {
    const required = normalise(m.name).filter((w) => w.length > 1)
    if (!required.length || !required.every((w) => words.has(w))) continue
    if (!best || required.length > best.score) {
      best = { id: m.id, score: required.length }
      tied = false
    } else if (required.length === best.score) tied = true
  }
  return best && !tied ? best.id : null
}

async function memberIdIsFree(memberId: string) {
  const taken = await db
    .select({ id: schema.user.id })
    .from(schema.user)
    .where(eq(schema.user.memberId, memberId))
    .limit(1)
  return taken.length === 0
}

export const auth = betterAuth({
  appName: "KV Design Studio",
  secret: process.env.BETTER_AUTH_SECRET,
  // In development any localhost port works; production uses BETTER_AUTH_URL.
  baseURL:
    process.env.BETTER_AUTH_URL ||
    (devLoginEnabled
      ? {
          allowedHosts: ["localhost:*", "127.0.0.1:*"],
          fallback: "http://localhost:3000",
        }
      : undefined),
  database: drizzleAdapter(db, {
    provider: "sqlite",
    schema: {
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  user: {
    additionalFields: {
      memberId: { type: "string", required: false, input: false },
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // refresh daily
  },
  socialProviders: googleConfigured
    ? {
        google: {
          clientId: process.env.GOOGLE_CLIENT_ID!,
          clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          prompt: "select_account",
          // With a single Workspace domain Google enforces it too (`hd` claim).
          hd: allowedEmailDomains.length === 1 ? allowedEmailDomains[0] : undefined,
        },
      }
    : {},
  emailAndPassword: { enabled: devLoginEnabled },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => {
          if (!isAllowedEmail(user.email)) {
            throw new APIError("FORBIDDEN", {
              message: `Sign in with your @${allowedEmailDomains[0]} account.`,
            })
          }
          const guess = guessMemberId(user.name)
          const memberId = guess && (await memberIdIsFree(guess)) ? guess : null
          return { data: { ...user, memberId } }
        },
      },
    },
  },
  plugins: [nextCookies()],
})

export type AuthSession = typeof auth.$Infer.Session
