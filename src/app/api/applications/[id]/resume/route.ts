import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { readFileSync, existsSync } from 'fs'
import { join } from 'path'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  return !!(await verifyToken(token))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { id } = await params
  const { getDb } = await import('@/lib/db')
  const db = getDb()
  const row = db.prepare('SELECT resume_filename, resume_original_name FROM job_applications WHERE id = ?').get(id) as
    | { resume_filename: string; resume_original_name: string }
    | undefined

  if (!row?.resume_filename) {
    return NextResponse.json({ error: 'not found' }, { status: 404 })
  }

  const filePath = join(process.cwd(), 'data', 'resumes', row.resume_filename)
  if (!existsSync(filePath)) {
    return NextResponse.json({ error: 'file not found' }, { status: 404 })
  }

  const buffer = readFileSync(filePath)
  const ext = row.resume_filename.split('.').pop()?.toLowerCase()
  const contentType =
    ext === 'pdf' ? 'application/pdf' :
    ext === 'docx' ? 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' :
    ext === 'doc' ? 'application/msword' :
    'application/octet-stream'

  return new Response(buffer, {
    headers: {
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${encodeURIComponent(row.resume_original_name || row.resume_filename)}"`,
    },
  })
}
