import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto"

/**
 * Encrypts shared passwords at rest with AES-256-GCM.
 * Set CREDENTIALS_KEY (any long random string). It falls back to
 * BETTER_AUTH_SECRET so development works, but a dedicated key means rotating
 * the auth secret won't lock you out of the vault.
 */
function key() {
  const secret = process.env.CREDENTIALS_KEY ?? process.env.BETTER_AUTH_SECRET
  if (!secret) throw new Error("Set CREDENTIALS_KEY to store passwords.")
  return createHash("sha256").update(secret).digest()
}

export function encryptSecret(plain: string) {
  const iv = randomBytes(12)
  const cipher = createCipheriv("aes-256-gcm", key(), iv)
  const enc = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()])
  return Buffer.concat([iv, cipher.getAuthTag(), enc]).toString("base64")
}

export function decryptSecret(payload: string) {
  const buf = Buffer.from(payload, "base64")
  const decipher = createDecipheriv("aes-256-gcm", key(), buf.subarray(0, 12))
  decipher.setAuthTag(buf.subarray(12, 28))
  return Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]).toString("utf8")
}
