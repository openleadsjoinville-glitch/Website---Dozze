import { NextResponse } from 'next/server'
import { createToken, COOKIE_NAME, COOKIE_MAX_AGE } from '@/lib/session'

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json()

    // Try DB-based auth first
    try {
      const { getDb } = await import('@/lib/db')
      const { verifyPassword } = await import('@/lib/password')
      const db = getDb()

      const user = db.prepare('SELECT * FROM admin_users WHERE email = ?').get(email) as {
        id: number; email: string; password_hash: string; must_change_password: number
      } | undefined

      if (user && verifyPassword(password, user.password_hash)) {
        const token = await createToken(email)
        const response = NextResponse.json({
          ok: true,
          mustChangePassword: user.must_change_password === 1,
        })
        response.cookies.set(COOKIE_NAME, token, {
          httpOnly: true,
          sameSite: 'lax',
          path: '/',
          maxAge: COOKIE_MAX_AGE,
          secure: process.env.NODE_ENV === 'production',
        })
        return response
      }
    } catch {
      // DB unavailable — fall back to env vars
    }

    // Env-var fallback (backwards-compat during first deploy)
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@dozzebusiness.com.br'
    const adminPassword = process.env.ADMIN_PASSWORD || 'admin123'
    if (email === adminEmail && password === adminPassword) {
      const token = await createToken(email)
      const response = NextResponse.json({ ok: true, mustChangePassword: false })
      response.cookies.set(COOKIE_NAME, token, {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        maxAge: COOKIE_MAX_AGE,
        secure: process.env.NODE_ENV === 'production',
      })
      return response
    }

    return NextResponse.json({ error: 'Credenciais inválidas' }, { status: 401 })
  } catch {
    return NextResponse.json({ error: 'internal error' }, { status: 500 })
  }
}
