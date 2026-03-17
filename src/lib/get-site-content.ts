// Server-only — reads site content from SQLite (falls back to defaults)
import { type SiteContent, defaultContent } from './site-content'

export async function getSiteContent(): Promise<SiteContent> {
  // During Next.js production build, the DB is not reliably available — return defaults.
  // Pages will be re-rendered at request time (ISR/dynamic) with live data.
  if (process.env.NEXT_PHASE === 'phase-production-build') {
    return defaultContent
  }

  try {
    const { getDb } = await import('./db')
    const db = getDb()
    const rows = db.prepare('SELECT key, value FROM site_content').all() as { key: string; value: string }[]
    const map = rows.reduce((acc, r) => ({ ...acc, [r.key]: JSON.parse(r.value) }), {} as Record<string, unknown>)

    // Merge each key with defaults to handle partial/missing data gracefully
    const merge = <T extends object>(key: string, def: T): T =>
      ({ ...def, ...((map[key] as Partial<T>) ?? {}) }) as T

    return {
      whatsapp: merge('whatsapp', defaultContent.whatsapp),
      contact: merge('contact', defaultContent.contact),
      home_hero: merge('home_hero', defaultContent.home_hero),
      home_about: merge('home_about', defaultContent.home_about),
      sobre_hero: merge('sobre_hero', defaultContent.sobre_hero),
      sobre_leaders: (map.sobre_leaders as SiteContent['sobre_leaders']) ?? defaultContent.sobre_leaders,
      sobre_missao_visao: merge('sobre_missao_visao', defaultContent.sobre_missao_visao),
      sobre_localizacao: merge('sobre_localizacao', defaultContent.sobre_localizacao),
      sobre_cta: merge('sobre_cta', defaultContent.sobre_cta),
      servicos_hero: merge('servicos_hero', defaultContent.servicos_hero),
      servicos_intro: merge('servicos_intro', defaultContent.servicos_intro),
      servicos_pilares: (map.servicos_pilares as SiteContent['servicos_pilares']) ?? defaultContent.servicos_pilares,
      servicos_diferenciais_intro: merge('servicos_diferenciais_intro', defaultContent.servicos_diferenciais_intro),
      servicos_diferenciais: (map.servicos_diferenciais as SiteContent['servicos_diferenciais']) ?? defaultContent.servicos_diferenciais,
      servicos_cta: merge('servicos_cta', defaultContent.servicos_cta),
      academia_hero: merge('academia_hero', defaultContent.academia_hero),
      academia_sobre: merge('academia_sobre', defaultContent.academia_sobre),
      academia_metodologia: merge('academia_metodologia', defaultContent.academia_metodologia),
      academia_metodologia_steps: (map.academia_metodologia_steps as SiteContent['academia_metodologia_steps']) ?? defaultContent.academia_metodologia_steps,
      academia_programas: merge('academia_programas', defaultContent.academia_programas),
      academia_programas_list: (map.academia_programas_list as SiteContent['academia_programas_list']) ?? defaultContent.academia_programas_list,
      academia_eventos_intro: merge('academia_eventos_intro', defaultContent.academia_eventos_intro),
      academia_cta: merge('academia_cta', defaultContent.academia_cta),
      academia_events: (map.academia_events as SiteContent['academia_events']) ?? defaultContent.academia_events,
      recrutamento_hero: merge('recrutamento_hero', defaultContent.recrutamento_hero),
      recrutamento_problema: merge('recrutamento_problema', defaultContent.recrutamento_problema),
      recrutamento_processo: merge('recrutamento_processo', defaultContent.recrutamento_processo),
      recrutamento_processo_steps: (map.recrutamento_processo_steps as SiteContent['recrutamento_processo_steps']) ?? defaultContent.recrutamento_processo_steps,
      recrutamento_diferenciais: merge('recrutamento_diferenciais', defaultContent.recrutamento_diferenciais),
      recrutamento_diferenciais_cards: (map.recrutamento_diferenciais_cards as SiteContent['recrutamento_diferenciais_cards']) ?? defaultContent.recrutamento_diferenciais_cards,
      recrutamento_posicoes: merge('recrutamento_posicoes', defaultContent.recrutamento_posicoes),
      recrutamento_posicoes_list: (map.recrutamento_posicoes_list as SiteContent['recrutamento_posicoes_list']) ?? defaultContent.recrutamento_posicoes_list,
      recrutamento_vagas_intro: merge('recrutamento_vagas_intro', defaultContent.recrutamento_vagas_intro),
      recrutamento_banco_talentos: merge('recrutamento_banco_talentos', defaultContent.recrutamento_banco_talentos),
      recrutamento_cta: merge('recrutamento_cta', defaultContent.recrutamento_cta),
      recrutamento_modal: merge('recrutamento_modal', defaultContent.recrutamento_modal),
      franquia_hero: merge('franquia_hero', defaultContent.franquia_hero),
      contato_hero: merge('contato_hero', defaultContent.contato_hero),
      politica_privacidade: merge('politica_privacidade', defaultContent.politica_privacidade),
    }
  } catch {
    return defaultContent
  }
}
