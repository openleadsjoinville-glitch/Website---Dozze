import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { getDb } from '@/lib/db'
import { hashPassword, generateRandomPassword } from '@/lib/password'

async function requireAuth() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  return token ? await verifyToken(token) : null
}

export async function GET() {
  try {
    const email = await requireAuth()
    if (!email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    const db = getDb()
    const users = db
      .prepare('SELECT id, name, email, role, must_change_password, created_at FROM admin_users ORDER BY created_at ASC')
      .all()

    return NextResponse.json({ users })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const email = await requireAuth()
    if (!email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    const { email: newEmail, name = '', role = 'admin' } = await request.json()
    if (!newEmail) return NextResponse.json({ error: 'E-mail obrigatório' }, { status: 400 })

    const password = generateRandomPassword()
    const db = getDb()

    try {
      db.prepare(
        'INSERT INTO admin_users (name, email, password_hash, role, must_change_password) VALUES (?, ?, ?, ?, 1)'
      ).run(name, newEmail, hashPassword(password), role)
    } catch {
      return NextResponse.json({ error: 'Este e-mail já está em uso' }, { status: 409 })
    }

    return NextResponse.json({ ok: true, password }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
