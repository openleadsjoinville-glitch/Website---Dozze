import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { unlinkSync, existsSync } from 'fs'
import { join } from 'path'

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
  const { status } = await request.json()
  const { getDb } = await import('@/lib/db')
  const db = getDb()
  db.prepare('UPDATE job_applications SET status = ? WHERE id = ?').run(status, id)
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
  const row = db.prepare('SELECT resume_filename FROM job_applications WHERE id = ?').get(id) as { resume_filename: string } | undefined
  if (row?.resume_filename) {
    const filePath = join(process.cwd(), 'data', 'resumes', row.resume_filename)
    if (existsSync(filePath)) unlinkSync(filePath)
  }
  db.prepare('DELETE FROM job_applications WHERE id = ?').run(id)
  return NextResponse.json({ ok: true })
}
