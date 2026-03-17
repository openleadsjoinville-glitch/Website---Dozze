import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  return !!(await verifyToken(token))
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const body = await request.json()
  const { title, area, location, type, description, requirements, status } = body

  const { getDb } = await import('@/lib/db')
  const db = getDb()
  db.prepare(`
    UPDATE job_openings SET
      title = COALESCE(?, title),
      area = COALESCE(?, area),
      location = COALESCE(?, location),
      type = COALESCE(?, type),
      description = COALESCE(?, description),
      requirements = COALESCE(?, requirements),
      status = COALESCE(?, status)
    WHERE id = ?
  `).run(title, area, location, type, description, requirements, status, id)

  return NextResponse.json({ ok: true })
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const { getDb } = await import('@/lib/db')
  const db = getDb()
  db.prepare('DELETE FROM job_openings WHERE id = ?').run(id)
  return NextResponse.json({ ok: true })
}
