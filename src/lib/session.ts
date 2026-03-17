// Web Crypto — works in Edge (middleware) and Node.js (API routes)
export const COOKIE_NAME = 'dozze_admin'
export const COOKIE_MAX_AGE = 7 * 24 * 60 * 60 // 7 days in seconds

function secret() {
  return process.env.SESSION_SECRET ?? 'dev-secret-please-set-SESSION_SECRET-in-env'
}

async function importKey(): Promise<CryptoKey> {
  return globalThis.crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(secret()),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign', 'verify']
  )
}

function b64url(buf: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(buf)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=/g, '')
}

function decodeB64url(str: string): string {
  return atob(str.replace(/-/g, '+').replace(/_/g, '/'))
}

export async function createToken(email: string): Promise<string> {
  const payload = btoa(JSON.stringify({ email, exp: Date.now() + COOKIE_MAX_AGE * 1000 }))
    .replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '')
  const key = await importKey()
  const sig = b64url(await globalThis.crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload)))
  return `${payload}.${sig}`
}

export async function verifyToken(token: string): Promise<string | null> {
  try {
    const [payload, sig] = token.split('.')
    if (!payload || !sig) return null
    const key = await importKey()
    const sigBytes = Uint8Array.from(decodeB64url(sig), (c) => c.charCodeAt(0))
    const valid = await globalThis.crypto.subtle.verify('HMAC', key, sigBytes, new TextEncoder().encode(payload))
    if (!valid) return null
    const { email, exp } = JSON.parse(decodeB64url(payload))
    if (exp < Date.now()) return null
    return email as string
  } catch {
    return null
  }
}
