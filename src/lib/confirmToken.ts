import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";

// Double opt-in token: the email address and an expiry, encrypted and
// authenticated with AES-256-GCM. Opaque to anyone without KIT_SIGNING_SECRET,
// so the address never appears in the link, and tamper-proof.

export const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000;

function key(secret: string) {
  if (!secret || secret.length < 32) throw new Error("KIT_SIGNING_SECRET must be at least 32 characters");
  return createHash("sha256").update(secret).digest();
}

export function sealToken(email: string, now: number, secret: string): string {
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(secret), iv);
  const body = Buffer.concat([cipher.update(JSON.stringify({ e: email, x: now + TOKEN_TTL_MS }), "utf8"), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), body]).toString("base64url");
}

/** The email inside a valid, unexpired token, or null for anything else. Never throws. */
export function openToken(token: unknown, now: number, secret: string): string | null {
  if (typeof token !== "string" || token.length < 40 || token.length > 2000) return null;
  try {
    const raw = Buffer.from(token, "base64url");
    const decipher = createDecipheriv("aes-256-gcm", key(secret), raw.subarray(0, 12));
    decipher.setAuthTag(raw.subarray(12, 28));
    const data = JSON.parse(Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString("utf8"));
    if (typeof data?.e !== "string" || typeof data?.x !== "number" || data.x < now) return null;
    return data.e;
  } catch {
    return null;
  }
}
