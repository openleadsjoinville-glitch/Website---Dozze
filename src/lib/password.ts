import { scryptSync, randomBytes, timingSafeEqual } from 'crypto'

/** Returns `salt:hash` */
export function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex')
  const hash = scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

/** Compares plain password against a stored `salt:hash` string */
export function verifyPassword(password: string, stored: string): boolean {
  try {
    const [salt, hash] = stored.split(':')
    if (!salt || !hash) return false
    const inputHash = scryptSync(password, salt, 64)
    return timingSafeEqual(Buffer.from(hash, 'hex'), inputHash)
  } catch {
    return false
  }
}

/** 12-character random password: letters + digits + symbols */
export function generateRandomPassword(length = 12): string {
  const chars = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789!@#$%'
  const bytes = randomBytes(length)
  return Array.from(bytes).map((b) => chars[b % chars.length]).join('')
}
