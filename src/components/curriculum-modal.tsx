'use client'

import { useState, useRef } from 'react'
import { X, Upload, Loader2, CheckCircle2, ArrowRight } from 'lucide-react'
import { useSiteContent } from '@/context/site-content-context'

interface Props {
  open: boolean
  onClose: () => void
  defaultArea?: string
  /** 'vaga' when coming from a specific job card; 'banco_talentos' otherwise */
  type?: 'vaga' | 'banco_talentos'
}

export function CurriculumModal({ open, onClose, defaultArea, type = 'banco_talentos' }: Props) {
  const { recrutamento_modal } = useSiteContent()
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')
  const [fileName, setFileName] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  if (!open) return null

  const areas = recrutamento_modal.areas_list
    ? recrutamento_modal.areas_list.split('\n').map(s => s.trim()).filter(Boolean)
    : []
  const geoOptions = recrutamento_modal.geo_list
    ? recrutamento_modal.geo_list.split('\n').map(s => s.trim()).filter(Boolean)
    : []
  const salaryOptions = recrutamento_modal.salary_list
    ? recrutamento_modal.salary_list.split('\n').map(s => s.trim()).filter(Boolean)
    : []

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    const form = e.currentTarget
    const formData = new FormData(form)
    try {
      const res = await fetch('/api/applications', { method: 'POST', body: formData })
      if (!res.ok) {
        const json = await res.json()
        throw new Error(json.error || 'Erro ao enviar')
      }
      setSuccess(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao enviar. Tente novamente.')
    } finally {
      setSubmitting(false)
    }
  }

  function handleClose() {
    setSuccess(false)
    setError('')
    setFileName('')
    onClose()
  }

  const inputClass =
    'w-full border border-zinc-200 px-4 py-3 text-sm text-dozze-dark placeholder:text-zinc-400 focus:outline-none focus:border-dozze-dark transition-colors bg-white'

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={handleClose}>
      <div className="absolute inset-0 bg-dozze-dark/80 backdrop-blur-sm" />
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="flex items-center justify-between px-8 py-6 border-b border-zinc-100">
          <div>
            <p className="text-dozze-lime text-[10px] font-bold tracking-[0.2em] uppercase mb-1">
              {defaultArea ? `Candidatura — ${defaultArea}` : 'Banco de Talentos'}
            </p>
            <h2 className="text-xl font-black text-dozze-dark tracking-tight">
              {recrutamento_modal.title}
            </h2>
          </div>
          <button onClick={handleClose} className="p-2 text-zinc-400 hover:text-dozze-dark transition-colors">
            <X size={20} />
          </button>
        </div>

        {success ? (
          <div className="px-8 py-16 text-center space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dozze-lime/20 mb-2">
              <CheckCircle2 className="w-8 h-8 text-dozze-lime" />
            </div>
            <h3 className="text-2xl font-black text-dozze-dark tracking-tight">{recrutamento_modal.success_title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-sm mx-auto">{recrutamento_modal.success_body}</p>
            <p className="text-zinc-400 text-xs">{recrutamento_modal.success_note}</p>
            <button onClick={handleClose}
              className="mt-4 inline-flex items-center gap-2 px-8 py-3 bg-dozze-dark text-white text-xs font-bold tracking-widest uppercase hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300">
              Fechar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="px-8 py-6 space-y-5">
            {/* Hidden metadata fields */}
            <input type="hidden" name="type" value={type} />
            <input type="hidden" name="desired_position" value={defaultArea ?? ''} />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Nome completo *</label>
                <input name="name" required placeholder="Seu nome completo" className={inputClass} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">E-mail *</label>
                <input name="email" type="email" required placeholder="seu@email.com" className={inputClass} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Telefone / WhatsApp *</label>
                <input name="phone" required placeholder="(47) 99999-9999" className={inputClass} />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Área de interesse *</label>
                <select name="area" required defaultValue={defaultArea ?? ''} className={inputClass}>
                  <option value="">Selecione uma área</option>
                  {areas.map((a) => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Pretensão salarial *</label>
              <select name="salary" required defaultValue="" className={inputClass}>
                <option value="">Selecione uma faixa</option>
                {salaryOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Disponibilidade geográfica *</label>
              <select name="geo" required defaultValue="" className={inputClass}>
                <option value="">Selecione sua disponibilidade</option>
                {geoOptions.map((g) => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Apresentação (opcional)</label>
              <textarea name="message" rows={3} placeholder="Breve apresentação do seu perfil, experiências e objetivos..." className={`${inputClass} resize-y`} />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold tracking-widest text-zinc-500 uppercase">Currículo (PDF — máx. 5MB)</label>
              <input ref={fileRef} name="resume" type="file" accept=".pdf" className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name || '')} />
              <button type="button" onClick={() => fileRef.current?.click()}
                className="w-full flex items-center gap-3 border border-dashed border-zinc-300 px-4 py-4 text-sm text-zinc-500 hover:border-dozze-dark hover:text-dozze-dark transition-colors">
                <Upload size={16} className="shrink-0" />
                <span className="truncate">{fileName || 'Clique para selecionar o arquivo'}</span>
              </button>
            </div>

            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

            <div className="flex items-center justify-between gap-4 pt-2 border-t border-zinc-100">
              <p className="text-zinc-400 text-xs">{recrutamento_modal.footer_note}</p>
              <button type="submit" disabled={submitting}
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-dozze-dark text-white text-xs font-black tracking-widest uppercase hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 disabled:opacity-60 shrink-0">
                {submitting ? (
                  <><Loader2 size={14} className="animate-spin" />Enviando...</>
                ) : (
                  <><span>{recrutamento_modal.submit_text}</span><ArrowRight size={14} /></>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
