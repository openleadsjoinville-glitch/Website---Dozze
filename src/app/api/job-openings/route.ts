import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  return !!(await verifyToken(token))
}

export async function GET() {
  const { getDb } = await import('@/lib/db')
  const db = getDb()
  const rows = db.prepare('SELECT * FROM job_openings ORDER BY created_at DESC').all()
  return NextResponse.json({ openings: rows })
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const body = await request.json()
  const { title, area, location, type, description, requirements } = body
  if (!title) return NextResponse.json({ error: 'title required' }, { status: 400 })

  const { getDb } = await import('@/lib/db')
  const db = getDb()
  const result = db.prepare(`
    INSERT INTO job_openings (title, area, location, type, description, requirements)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(title, area || '', location || 'Remoto/Nacional', type || 'CLT', description || '', requirements || '')

  return NextResponse.json({ ok: true, id: result.lastInsertRowid })
}
