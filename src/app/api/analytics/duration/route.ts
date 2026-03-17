import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const { page_path, duration_seconds } = await request.json()
    if (!page_path || !duration_seconds || duration_seconds < 2 || duration_seconds > 3600) {
      return NextResponse.json({ ok: true })
    }

    const { getDb } = await import('@/lib/db')
    const db = getDb()
    db.prepare(`
      UPDATE page_views SET duration_seconds = ?
      WHERE id = (
        SELECT id FROM page_views
        WHERE page_path = ? AND duration_seconds IS NULL
        ORDER BY created_at DESC LIMIT 1
      )
    `).run(Math.round(duration_seconds), page_path)

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: true })
  }
}
