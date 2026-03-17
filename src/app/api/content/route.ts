import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  const email = await verifyToken(token)
  return !!email
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const { getDb } = await import('@/lib/db')
    const db = getDb()
    const rows = db.prepare('SELECT key, value, updated_at FROM site_content').all()
    return NextResponse.json({ content: rows })
  } catch {
    return NextResponse.json({ error: 'internal error' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }

  try {
    const { key, value } = await request.json()
    if (!key || value === undefined) {
      return NextResponse.json({ error: 'missing key or value' }, { status: 400 })
    }

    const { getDb } = await import('@/lib/db')
    const db = getDb()
    db.prepare(`
      INSERT INTO site_content (key, value, updated_at)
      VALUES (?, ?, strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
      ON CONFLICT(key) DO UPDATE SET
        value = excluded.value,
        updated_at = strftime('%Y-%m-%dT%H:%M:%SZ', 'now')
    `).run(key, JSON.stringify(value))

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'internal error' }, { status: 500 })
  }
}
