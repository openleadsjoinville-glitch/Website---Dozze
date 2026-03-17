import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { page_path, referrer, user_agent } = await request.json()
    if (!page_path) return NextResponse.json({ error: 'missing page_path' }, { status: 400 })

    const { getDb } = await import('@/lib/db')
    const db = getDb()
    db.prepare('INSERT INTO page_views (page_path, referrer, user_agent) VALUES (?, ?, ?)').run(
      page_path,
      referrer || null,
      user_agent || null
    )
    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ error: 'internal error' }, { status: 500 })
  }
}
