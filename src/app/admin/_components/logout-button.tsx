'use client'

import { useRouter } from 'next/navigation'
import { LogOut } from 'lucide-react'

export function LogoutButton() {
  const router = useRouter()

  async function handleLogout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    router.push('/admin/login')
    router.refresh()
  }

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 text-xs tracking-widest uppercase transition-colors"
      style={{ color: 'var(--adm-text-40)' }}
      onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--adm-text)')}
      onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = 'var(--adm-text-40)')}
    >
      <LogOut size={14} />
      Sair
    </button>
  )
}
