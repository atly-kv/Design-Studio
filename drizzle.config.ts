import { existsSync } from "node:fs"
import { defineConfig } from "drizzle-kit"

// drizzle-kit doesn't read Next's env files, so load them the same way Next does.
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file)
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "turso",
  dbCredentials: {
    url: process.env.DATABASE_URL || "file:./data/kv-portal.db",
    authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
  },
})
