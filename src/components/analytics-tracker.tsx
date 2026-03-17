'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export function AnalyticsTracker() {
  const pathname = usePathname()
  const entryTimeRef = useRef<number>(Date.now())

  useEffect(() => {
    if (pathname.startsWith('/admin')) return

    const entryTime = Date.now()
    entryTimeRef.current = entryTime

    fetch('/api/analytics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        page_path: pathname,
        referrer: document.referrer || null,
        user_agent: navigator.userAgent,
      }),
    }).catch(() => {})

    return () => {
      const duration = Math.round((Date.now() - entryTime) / 1000)
      if (duration >= 2) {
        fetch('/api/analytics/duration', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ page_path: pathname, duration_seconds: duration }),
          keepalive: true,
        }).catch(() => {})
      }
    }
  }, [pathname])

  return null
}
