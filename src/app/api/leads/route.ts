import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { sendLeadEmail } from '@/lib/email'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  return !!(await verifyToken(token))
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { name, email, phone, company, subject, message } = body

    if (!name || !email || !subject) {
      return NextResponse.json({ error: 'missing required fields' }, { status: 400 })
    }

    const { getDb } = await import('@/lib/db')
    const db = getDb()
    db.prepare(`
      INSERT INTO leads (name, email, phone, company, subject, message)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(name, email, phone ?? '', company ?? '', subject, message ?? '')

    // Send email notification (fire-and-forget)
    sendLeadEmail({ name, email, phone: phone ?? '', company: company ?? '', subject, message: message ?? '' })
      .catch((err) => console.error('[email] Failed to send lead notification:', err))

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'internal error' }, { status: 500 })
  }
}

export async function GET() {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: 'unauthorized' }, { status: 401 })
  }
  const { getDb } = await import('@/lib/db')
  const db = getDb()
  const rows = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all()
  return NextResponse.json({ leads: rows })
}
