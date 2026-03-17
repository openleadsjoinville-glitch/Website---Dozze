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

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const email = await requireAuth()
    if (!email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    const { id } = await params
    const body = await request.json()
    const db = getDb()

    // Reset password
    if (body.resetPassword) {
      const password = generateRandomPassword()
      db.prepare(
        'UPDATE admin_users SET password_hash = ?, must_change_password = 1 WHERE id = ?'
      ).run(hashPassword(password), id)
      return NextResponse.json({ ok: true, password })
    }

    // Update name / role
    const updates: string[] = []
    const values: unknown[] = []
    if (body.name !== undefined) { updates.push('name = ?'); values.push(body.name) }
    if (body.role !== undefined) { updates.push('role = ?'); values.push(body.role) }
    if (updates.length === 0) return NextResponse.json({ error: 'Nada para atualizar' }, { status: 400 })

    values.push(id)
    db.prepare(`UPDATE admin_users SET ${updates.join(', ')} WHERE id = ?`).run(...values)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const email = await requireAuth()
    if (!email) return NextResponse.json({ error: 'Não autenticado' }, { status: 401 })

    const { id } = await params
    const db = getDb()

    // Prevent deleting own account
    const target = db.prepare('SELECT email FROM admin_users WHERE id = ?').get(id) as { email: string } | undefined
    if (target?.email === email) {
      return NextResponse.json({ error: 'Você não pode excluir sua própria conta' }, { status: 400 })
    }

    db.prepare('DELETE FROM admin_users WHERE id = ?').run(id)
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'Erro interno' }, { status: 500 })
  }
}
