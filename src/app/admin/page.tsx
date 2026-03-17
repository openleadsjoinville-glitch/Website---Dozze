import { redirect } from 'next/navigation'
import { cookies } from 'next/headers'
import { verifyToken, COOKIE_NAME } from '@/lib/session'
import { getDb } from '@/lib/db'
import { AdminDashboard, type JobOpening, type JobApplication, type AdminUser, type Lead } from './_components/dashboard'

export default async function AdminPage() {
  // Verify session
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE_NAME)?.value
  const email = token ? await verifyToken(token) : null
  if (!email) redirect('/admin/login')

  const db = getDb()

  // Get logged-in user info
  const currentUser = db.prepare('SELECT role, must_change_password FROM admin_users WHERE email = ?').get(email) as
    { role: string; must_change_password: number } | undefined

  // Force password change on first access
  if (currentUser?.must_change_password === 1) {
    redirect('/admin/change-password')
  }

  const userRole = currentUser?.role ?? 'admin'

  // Fetch page views (last 50k)
  const rawViews = db
    .prepare('SELECT page_path, created_at, referrer, user_agent, duration_seconds FROM page_views ORDER BY created_at DESC LIMIT 50000')
    .all() as { page_path: string; created_at: string; referrer: string | null; user_agent: string | null; duration_seconds: number | null }[]

  // Aggregate
  const now = new Date()
  const todayStr = now.toISOString().split('T')[0]
  const weekAgo = new Date(now); weekAgo.setDate(weekAgo.getDate() - 7)
  const monthAgo = new Date(now); monthAgo.setDate(monthAgo.getDate() - 30)

  const totalVisits = rawViews.length
  const todayVisits = rawViews.filter((v) => v.created_at.startsWith(todayStr)).length
  const weekVisits = rawViews.filter((v) => new Date(v.created_at) >= weekAgo).length
  const monthVisits = rawViews.filter((v) => new Date(v.created_at) >= monthAgo).length

  // Visits per day — last 30 days
  const visitsByDay = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now)
    d.setDate(d.getDate() - (29 - i))
    const date = d.toISOString().split('T')[0]
    const visits = rawViews.filter((v) => v.created_at.startsWith(date)).length
    return { date, visits }
  })

  // Top 10 pages
  const pageCounts = rawViews.reduce((acc, v) => {
    acc[v.page_path] = (acc[v.page_path] || 0) + 1
    return acc
  }, {} as Record<string, number>)
  const topPages = Object.entries(pageCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([path, count]) => ({ path, count }))

  // Average session duration
  const durationsWithValues = rawViews.filter((v) => v.duration_seconds !== null && v.duration_seconds > 2)
  const avgDuration = durationsWithValues.length > 0
    ? Math.round(durationsWithValues.reduce((sum, v) => sum + (v.duration_seconds ?? 0), 0) / durationsWithValues.length)
    : 0

  // Top referrers
  const referrerCounts: Record<string, number> = {}
  for (const v of rawViews) {
    if (!v.referrer) continue
    let host = v.referrer
    try { host = new URL(v.referrer).hostname.replace(/^www\./, '') } catch { /* ignore */ }
    referrerCounts[host] = (referrerCounts[host] || 0) + 1
  }
  const topReferrers = Object.entries(referrerCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6)
    .map(([referrer, count]) => ({ referrer, count }))

  // Device breakdown
  const deviceCounts = { Mobile: 0, Desktop: 0, Tablet: 0 }
  for (const v of rawViews) {
    if (!v.user_agent) continue
    if (/tablet|ipad/i.test(v.user_agent)) deviceCounts.Tablet++
    else if (/mobile|android|iphone/i.test(v.user_agent)) deviceCounts.Mobile++
    else deviceCounts.Desktop++
  }
  const deviceBreakdown = Object.entries(deviceCounts).map(([device, count]) => ({ device, count }))

  const uniquePages = Object.keys(pageCounts).length

  // Fetch content
  const contentRows = (
    db.prepare('SELECT key, value FROM site_content').all() as { key: string; value: string }[]
  ).map((r) => ({ key: r.key, value: JSON.parse(r.value) as unknown }))

  // Fetch job openings + applications
  let jobOpenings: JobOpening[] = []
  let applications: JobApplication[] = []
  try {
    jobOpenings = db.prepare('SELECT * FROM job_openings ORDER BY created_at DESC').all() as JobOpening[]
    applications = db.prepare('SELECT * FROM job_applications ORDER BY created_at DESC').all() as JobApplication[]
  } catch { /* tables created on next request */ }

  // Fetch admin users
  let adminUsers: AdminUser[] = []
  try {
    adminUsers = db.prepare('SELECT id, name, email, role, must_change_password, created_at FROM admin_users ORDER BY created_at ASC').all() as AdminUser[]
  } catch { /* table will be created */ }

  // Fetch leads
  let leads: Lead[] = []
  try {
    leads = db.prepare('SELECT * FROM leads ORDER BY created_at DESC').all() as Lead[]
  } catch { /* table will be created */ }

  return (
    <AdminDashboard
      totalVisits={totalVisits}
      todayVisits={todayVisits}
      weekVisits={weekVisits}
      monthVisits={monthVisits}
      visitsByDay={visitsByDay}
      topPages={topPages}
      avgDuration={avgDuration}
      topReferrers={topReferrers}
      deviceBreakdown={deviceBreakdown}
      uniquePages={uniquePages}
      contentRows={contentRows}
      userEmail={email}
      userRole={userRole}
      initialOpenings={jobOpenings}
      initialApplications={applications}
      initialUsers={adminUsers}
      initialLeads={leads}
    />
  )
}
