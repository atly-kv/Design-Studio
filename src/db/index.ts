import { createClient, type Client } from "@libsql/client"
import { drizzle } from "drizzle-orm/libsql"
import * as schema from "./schema"

/**
 * One libSQL client per server process. In development the module is
 * re-evaluated on every edit, so the client is parked on `globalThis`.
 *
 * - Local: `DATABASE_URL=file:./data/kv-portal.db` (the default)
 * - Turso: `DATABASE_URL=libsql://<db>.turso.io` + `DATABASE_AUTH_TOKEN`
 */
const globalForDb = globalThis as unknown as { kvPortalDb?: Client }

const client =
  globalForDb.kvPortalDb ??
  createClient({
    url: process.env.DATABASE_URL || "file:./data/kv-portal.db",
    authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
  })

if (process.env.NODE_ENV !== "production") globalForDb.kvPortalDb = client

export const db = drizzle(client, { schema })
export { schema }
