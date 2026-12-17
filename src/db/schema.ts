import { sql } from "drizzle-orm"
import {
  index,
  integer,
  primaryKey,
  sqliteTable,
  text,
  uniqueIndex,
} from "drizzle-orm/sqlite-core"

/** Millisecond timestamp column that defaults to "now" inside SQLite. */
const timestamp = (name: string) =>
  integer(name, { mode: "timestamp_ms" })
    .notNull()
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)

/* -------------------------------------------------------------------------- */
/*  Better Auth tables                                                         */
/*  Keys must match Better Auth's field names; column names can differ.        */
/* -------------------------------------------------------------------------- */

export const user = sqliteTable(
  "user",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    emailVerified: integer("email_verified", { mode: "boolean" })
      .notNull()
      .default(false),
    image: text("image"),
    /** Links the account to a person in `src/data/team.ts`. */
    memberId: text("member_id"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [uniqueIndex("user_member_id_unique").on(t.memberId)]
)

export const session = sqliteTable(
  "session",
  {
    id: text("id").primaryKey(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    token: text("token").notNull().unique(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
  },
  (t) => [index("session_user_id_idx").on(t.userId)]
)

export const account = sqliteTable(
  "account",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: integer("access_token_expires_at", {
      mode: "timestamp_ms",
    }),
    refreshTokenExpiresAt: integer("refresh_token_expires_at", {
      mode: "timestamp_ms",
    }),
    scope: text("scope"),
    password: text("password"),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [index("account_user_id_idx").on(t.userId)]
)

export const verification = sqliteTable(
  "verification",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: integer("expires_at", { mode: "timestamp_ms" }).notNull(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [index("verification_identifier_idx").on(t.identifier)]
)

/* -------------------------------------------------------------------------- */
/*  Portal tables                                                              */
/* -------------------------------------------------------------------------- */

/** Personal: which onboarding checklist items a person has ticked. */
export const onboardingProgress = sqliteTable(
  "onboarding_progress",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    itemId: text("item_id").notNull(),
    completedAt: timestamp("completed_at"),
  },
  (t) => [primaryKey({ columns: [t.userId, t.itemId] })]
)

/** Personal: starred prompts (built-in or studio-added). */
export const promptFavorite = sqliteTable(
  "prompt_favorite",
  {
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    promptId: text("prompt_id").notNull(),
    createdAt: timestamp("created_at"),
  },
  (t) => [primaryKey({ columns: [t.userId, t.promptId] })]
)

/** Shared: prompts added by the studio, visible to everyone. */
export const customPrompt = sqliteTable(
  "custom_prompt",
  {
    id: text("id").primaryKey(),
    authorId: text("author_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    category: text("category").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [index("custom_prompt_created_at_idx").on(t.createdAt)]
)

/** Shared: up-skilling session ideas on the board. */
export const sessionProposal = sqliteTable(
  "session_proposal",
  {
    id: text("id").primaryKey(),
    authorId: text("author_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    /** A team member id, or a free-text guest name. */
    speaker: text("speaker").notNull(),
    topic: text("topic").notNull(),
    summary: text("summary").notNull().default(""),
    createdAt: timestamp("created_at"),
  },
  (t) => [index("session_proposal_created_at_idx").on(t.createdAt)]
)

/** Shared: one upvote per person per idea. */
export const proposalVote = sqliteTable(
  "proposal_vote",
  {
    proposalId: text("proposal_id")
      .notNull()
      .references(() => sessionProposal.id, { onDelete: "cascade" }),
    userId: text("user_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    createdAt: timestamp("created_at"),
  },
  (t) => [
    primaryKey({ columns: [t.proposalId, t.userId] }),
    index("proposal_vote_user_id_idx").on(t.userId),
  ]
)

/**
 * Shared: blog posts. Anyone can submit; a reviewer approves them before they
 * are visible to the studio. `reviewNote` carries feedback when changes are
 * requested.
 */
export const blogPost = sqliteTable(
  "blog_post",
  {
    id: text("id").primaryKey(),
    authorId: text("author_id")
      .notNull()
      .references(() => user.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    category: text("category").notNull(),
    summary: text("summary").notNull(),
    body: text("body").notNull(),
    /** pending | changes_requested | published */
    status: text("status").notNull().default("pending"),
    reviewerId: text("reviewer_id").references(() => user.id, { onDelete: "set null" }),
    reviewNote: text("review_note"),
    reviewedAt: integer("reviewed_at", { mode: "timestamp_ms" }),
    publishedAt: integer("published_at", { mode: "timestamp_ms" }),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [
    index("blog_post_status_idx").on(t.status),
    index("blog_post_author_id_idx").on(t.authorId),
  ]
)

/* -------------------------------------------------------------------------- */
/*  Shared software logins (passwords are encrypted, see lib/vault.ts)         */
/* -------------------------------------------------------------------------- */

export const credential = sqliteTable(
  "credential",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    category: text("category"),
    url: text("url"),
    username: text("username"),
    /** AES-256-GCM, base64 of iv + tag + ciphertext. Never sent in lists. */
    passwordEnc: text("password_enc"),
    plan: text("plan"),
    notes: text("notes"),
    createdBy: text("created_by").references(() => user.id, { onDelete: "set null" }),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [index("credential_name_idx").on(t.name)]
)

/* -------------------------------------------------------------------------- */
/*  Studio skills (seeded from src/data/skills.ts, then edited by admins)      */
/* -------------------------------------------------------------------------- */

export const skill = sqliteTable(
  "skill",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    platform: text("platform").notNull(),
    kind: text("kind").notNull(),
    phase: text("phase").notNull(),
    summary: text("summary").notNull(),
    designUse: text("design_use").notNull(),
    starter: text("starter").notNull(),
    position: integer("position").notNull().default(0),
    createdAt: timestamp("created_at"),
    updatedAt: timestamp("updated_at").$onUpdate(() => new Date()),
  },
  (t) => [index("skill_position_idx").on(t.position)]
)
