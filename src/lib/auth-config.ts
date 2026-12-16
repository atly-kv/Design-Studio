/**
 * Environment-driven auth settings, shared by the auth server, API routes and
 * the sign-in page. Server-only: never import this from a client component.
 */

const list = (value: string | undefined) =>
  (value ?? "")
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)

export const isProduction = process.env.NODE_ENV === "production"

export const googleConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET
)

/**
 * Pick-a-teammate sign-in for local development, so the portal works before a
 * Google OAuth client exists. Never available in production builds.
 */
export const devLoginEnabled = !isProduction

/** Mailbox domain used by development accounts (never a real address). */
export const DEV_EMAIL_DOMAIN = "dev.kv.local"

export const allowedEmailDomains = (() => {
  const domains = list(process.env.ALLOWED_EMAIL_DOMAINS)
  return domains.length ? domains : ["keyvalue.systems"]
})()

const adminEmails = new Set(list(process.env.ADMIN_EMAILS))

export function emailDomain(email: string) {
  return email.slice(email.lastIndexOf("@") + 1).toLowerCase()
}

export function isAllowedEmail(email: string) {
  const domain = emailDomain(email)
  if (devLoginEnabled && domain === DEV_EMAIL_DOMAIN) return true
  return allowedEmailDomains.includes(domain)
}

export function isAdminEmail(email: string) {
  return adminEmails.has(email.toLowerCase())
}
