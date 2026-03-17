import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { getDb } from '@/lib/db'
import { hashPassword } from '@/lib/password'

export async function PATCH(request: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get(COOKIE_NAME)?.value
    const email = token ? await verifyToken(token) : null
    if (!email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    const { newPassword } = await request.json()
    if (!newPassword || newPassword.length < 6) {
      return NextResponse.json({ error: 'A senha deve ter pelo menos 6 caracteres' }, { status: 400 })
    }

    const db = getDb()
    db.prepare(
      'UPDATE admin_users SET password_hash = ?, must_change_password = 0 WHERE email = ?'
    ).run(hashPassword(newPassword), email)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
