'use client'

import { createContext, useContext } from 'react'
import { type SiteContent, defaultContent } from '@/lib/site-content'

const SiteContentContext = createContext<SiteContent>(defaultContent)

export function SiteContentProvider({
  initialContent,
  children,
}: {
  initialContent: SiteContent
  children: React.ReactNode
}) {
  return (
    <SiteContentContext.Provider value={initialContent}>
      {children}
    </SiteContentContext.Provider>
  )
}

export function useSiteContent(): SiteContent {
  return useContext(SiteContentContext)
}
