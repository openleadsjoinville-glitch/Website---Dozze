import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { writeFileSync, mkdirSync, existsSync } from 'fs'
import { join } from 'path'
import { sendApplicationEmail } from '@/lib/email'

async function requireAdmin(): Promise<boolean> {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  if (!token) return false
  return !!(await verifyToken(token))
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const area = formData.get('area') as string
    const desired_position = formData.get('desired_position') as string
    const message = (formData.get('message') as string) || ''
    const geo = (formData.get('geo') as string) || ''
    const salary = (formData.get('salary') as string) || ''
    const type = ((formData.get('type') as string) || 'banco_talentos') as 'vaga' | 'banco_talentos'
    const resume = formData.get('resume') as File | null

    if (!name || !email || !phone || !area) {
      return NextResponse.json({ error: 'missing required fields' }, { status: 400 })
    }

    // If desired_position not provided, fall back to area
    const effective_position = desired_position || area

    let resume_filename = ''
    let resume_original_name = ''

    if (resume && resume.size > 0) {
      const resumesDir = join(process.cwd(), 'data', 'resumes')
      if (!existsSync(resumesDir)) mkdirSync(resumesDir, { recursive: true })

      const ext = resume.name.split('.').pop()?.toLowerCase() || 'pdf'
      resume_filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`
      resume_original_name = resume.name
      const buffer = Buffer.from(await resume.arrayBuffer())
      writeFileSync(join(resumesDir, resume_filename), buffer)
    }

    const { getDb } = await import('@/lib/db')
    const db = getDb()
    db.prepare(`
      INSERT INTO job_applications (name, email, phone, area, desired_position, message, resume_filename, resume_original_name)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(name, email, phone, area, effective_position, message, resume_filename, resume_original_name)

    // Send email notification (fire-and-forget — don't block the response)
    sendApplicationEmail({ name, email, phone, area, desired_position: effective_position, message, geo, salary, resume_original_name: resume_original_name || undefined, type })
      .catch((err) => console.error('[email] Failed to send notification:', err))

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
  const rows = db.prepare('SELECT * FROM job_applications ORDER BY created_at DESC').all()
  return NextResponse.json({ applications: rows })
}
