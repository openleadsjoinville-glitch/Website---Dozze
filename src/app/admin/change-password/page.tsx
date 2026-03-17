'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Logo } from '@/components/ui/logo'
import { Eye, EyeOff, Lock, Loader2, Check, ArrowLeft } from 'lucide-react'

export default function ChangePasswordPage() {
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const router = useRouter()

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (newPassword !== confirmPassword) {
      setError('As senhas não coincidem.')
      return
    }
    if (newPassword.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.')
      return
    }
    setLoading(true)
    setError('')
    const res = await fetch('/api/auth/change-password', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ newPassword }),
    })
    if (res.ok) {
      setDone(true)
      setTimeout(() => router.push('/admin'), 1200)
    } else {
      const data = await res.json()
      setError(data.error || 'Erro ao alterar senha.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#04161F]">
      <div className="w-full max-w-sm space-y-8 px-6">
        <div className="flex flex-col items-center gap-3">
          <Logo isDark />
          <div className="text-center mt-2">
            <p className="text-[#C8F135] text-xs font-bold tracking-[0.4em] uppercase mb-1">Segurança</p>
            <h1 className="text-white text-2xl font-black tracking-tight">Alterar senha</h1>
            <p className="text-white/40 text-sm mt-1">Escolha uma senha segura para continuar.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-white/60 text-xs tracking-widest uppercase flex items-center gap-1.5">
              <Lock size={10} />
              Nova Senha
            </label>
            <div className="relative">
              <input
                type={showNew ? 'text' : 'password'}
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-[#C8F135] focus:outline-none px-4 py-2.5 pr-10 text-sm transition-colors"
                placeholder="Mínimo 6 caracteres"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                {showNew ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-white/60 text-xs tracking-widest uppercase flex items-center gap-1.5">
              <Lock size={10} />
              Confirmar Senha
            </label>
            <div className="relative">
              <input
                type={showConfirm ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:border-[#C8F135] focus:outline-none px-4 py-2.5 pr-10 text-sm transition-colors"
                placeholder="Repita a nova senha"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
              >
                {showConfirm ? <EyeOff size={14} /> : <Eye size={14} />}
              </button>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading || done}
            className="w-full flex items-center justify-center gap-2 bg-[#C8F135] text-[#04161F] font-black tracking-widest py-2.5 hover:bg-white transition-colors disabled:opacity-70"
          >
            {done ? (
              <><Check size={14} /> Senha alterada! Redirecionando...</>
            ) : loading ? (
              <><Loader2 size={14} className="animate-spin" /> Salvando...</>
            ) : (
              'Salvar nova senha'
            )}
          </button>
        </form>

        <Link
          href="/admin"
          className="flex items-center justify-center gap-1.5 text-white/30 hover:text-white/60 text-xs transition-colors"
        >
          <ArrowLeft size={12} /> Voltar ao painel
        </Link>
      </div>
    </div>
  )
}
