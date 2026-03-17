'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts'
import Link from 'next/link'
import { LogoutButton } from './logout-button'
import {
  Eye, TrendingUp, Calendar, Globe2, Save, Check, BarChart2,
  Home, Users, Briefcase, GraduationCap, UserSearch, Mail,
  Settings, Plus, Trash2, ChevronDown, ChevronUp,
  ClipboardList, Download, Upload, Pencil, RefreshCw, X, FileText, Loader2,
  Clock, Activity, Monitor, Link2, Sun, Moon, UserCog, ArrowRight, Lock,
} from 'lucide-react'
import type { Leader, TrainingEvent, ServicePilar, ServiceDiff, AcademiaMethodologyStep, AcademiaProgram, RecrutamentoStep, RecrutamentoDiff, RecrutamentoPosition } from '@/lib/site-content'
import { defaultContent } from '@/lib/site-content'
import { Logo } from '@/components/ui/logo'

// ── Types ──────────────────────────────────────────────────────────────────────

interface DayVisits { date: string; visits: number }
interface TopPage { path: string; count: number }
interface ContentRow { key: string; value: unknown }

export interface JobOpening {
  id: number
  title: string
  area: string
  location: string
  type: string
  description: string
  requirements: string
  status: 'active' | 'inactive'
  created_at: string
}

export interface JobApplication {
  id: number
  name: string
  email: string
  phone: string
  area: string
  desired_position: string
  message: string
  resume_filename: string
  resume_original_name: string
  status: 'novo' | 'analisando' | 'aprovado' | 'reprovado'
  created_at: string
}

export interface AdminUser {
  id: number
  name: string
  email: string
  role: string
  must_change_password: number
  created_at: string
}

export interface Lead {
  id: number
  name: string
  email: string
  phone: string
  company: string
  subject: string
  message: string
  status: string
  created_at: string
}

interface TopReferrer { referrer: string; count: number }
interface DeviceStat { device: string; count: number }

interface Props {
  totalVisits: number
  todayVisits: number
  weekVisits: number
  monthVisits: number
  visitsByDay: DayVisits[]
  topPages: TopPage[]
  avgDuration: number
  topReferrers: TopReferrer[]
  deviceBreakdown: DeviceStat[]
  uniquePages: number
  contentRows: ContentRow[]
  userEmail: string
  userRole: string
  initialOpenings: JobOpening[]
  initialApplications: JobApplication[]
  initialUsers: AdminUser[]
  initialLeads: Lead[]
}

type PageId = 'analytics' | 'home' | 'sobre' | 'servicos' | 'academia' | 'recrutamento' | 'contato' | 'global' | 'vagas' | 'leads' | 'politica' | 'usuarios'
type FieldType = 'text' | 'textarea' | 'url' | 'image' | 'select' | 'words'

interface FieldDef {
  name: string
  label: string
  placeholder?: string
  type?: FieldType
  options?: { value: string; label: string }[]
  imageRec?: string // recommended size/format hint for image fields
}

interface SectionDef {
  key: string
  title: string
  description?: string
  fields: FieldDef[]
  isLeaders?: true
  isEvents?: true
  isPilares?: true
  isDiffs?: true
  isMethodologySteps?: true
  isProgramas?: true
  isRecrutamentoSteps?: true
  isRecrutamentoDiffs?: true
  isRecrutamentoPositions?: true
  isRedirect?: true
  redirectTo?: Exclude<PageId, 'analytics' | 'politica' | 'usuarios'>
}

// ── Page / Section Config ──────────────────────────────────────────────────────

const PAGES: { id: PageId; label: string; icon: React.ComponentType<{ size?: number }> }[] = [
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
  { id: 'vagas', label: 'Vagas', icon: ClipboardList },
  { id: 'leads', label: 'CRM Leads', icon: Users },
  { id: 'usuarios', label: 'Usuários', icon: UserCog },
  { id: 'home', label: 'Home', icon: Home },
  { id: 'sobre', label: 'Sobre Nós', icon: Users },
  { id: 'servicos', label: 'Serviços', icon: Briefcase },
  { id: 'academia', label: 'Academia', icon: GraduationCap },
  { id: 'recrutamento', label: 'Recrutamento', icon: UserSearch },
  { id: 'contato', label: 'Contato', icon: Mail },
  { id: 'politica', label: 'Política de Privacidade', icon: FileText },
  { id: 'global', label: 'Global', icon: Settings },
]

const SECTIONS: Record<Exclude<PageId, 'analytics' | 'vagas' | 'leads' | 'politica' | 'usuarios'>, SectionDef[]> = {
  home: [
    {
      key: 'home_hero',
      title: 'Hero / Capa',
      description: 'Imagem de fundo, título e botões da seção principal da home',
      fields: [
        { name: 'bg_image', label: 'Imagem de fundo (URL)', type: 'image', placeholder: '/servicos-hero.webp', imageRec: '1920×1080px · Paisagem · JPG, PNG ou WebP · Máx 5MB' },
        { name: 'title', label: 'Título (texto antes da palavra giratória)', type: 'textarea' },
        { name: 'rotating_words', label: 'Palavras da capa (efeito de escrita)', type: 'words', placeholder: 'Ex: hospitalidade.' },
        { name: 'cta1_text', label: 'Botão 1 — Texto' },
        { name: 'cta1_href', label: 'Botão 1 — Link', type: 'url' },
        { name: 'cta2_text', label: 'Botão 2 — Texto' },
        { name: 'cta2_href', label: 'Botão 2 — Link', type: 'url' },
      ],
    },
    {
      key: 'home_about',
      title: 'Seção Sobre / Quem Somos',
      description: 'Textos, imagem e assinatura da seção sobre da home',
      fields: [
        { name: 'badge', label: 'Badge (rótulo)' },
        { name: 'title', label: 'Título da seção', type: 'textarea' },
        { name: 'quote', label: 'Citação em destaque', type: 'textarea' },
        { name: 'body', label: 'Texto principal', type: 'textarea' },
        { name: 'founder_name', label: 'Nome do fundador' },
        { name: 'founder_role', label: 'Cargo do fundador' },
        { name: 'image', label: 'Foto lateral (URL)', type: 'image', imageRec: '800×600px · Retrato ou Paisagem · JPG, PNG ou WebP · Máx 5MB' },
        { name: 'essence_title', label: 'Card — Título' },
        { name: 'essence_text', label: 'Card — Texto', type: 'textarea' },
      ],
    },
    {
      key: 'redirect_servicos',
      title: 'Administração Hoteleira',
      description: 'Seção de serviços e soluções de gestão hoteleira exibida na home.',
      fields: [],
      isRedirect: true,
      redirectTo: 'servicos',
    },
    {
      key: 'redirect_academia',
      title: 'Educação Corporativa',
      description: 'Treinamentos e eventos da Academia Dozze exibidos na home.',
      fields: [],
      isRedirect: true,
      redirectTo: 'academia',
    },
    {
      key: 'redirect_recrutamento',
      title: 'Seleção e Recrutamento',
      description: 'Seção de recrutamento e seleção de lideranças exibida na home.',
      fields: [],
      isRedirect: true,
      redirectTo: 'recrutamento',
    },
    {
      key: 'redirect_diferenciais',
      title: 'Diferenciais — O que nos torna únicos',
      description: 'Cards de diferenciais exibidos na home. Editável na página de Serviços.',
      fields: [],
      isRedirect: true,
      redirectTo: 'servicos',
    },
    {
      key: 'redirect_missao',
      title: 'O que nos move todos os dias',
      description: 'Missão, visão e valores exibidos na home. Editável na página Sobre Nós.',
      fields: [],
      isRedirect: true,
      redirectTo: 'sobre',
    },
    {
      key: 'redirect_lideranca',
      title: 'Quem está à frente da estratégia',
      description: 'Perfis dos líderes exibidos na home e na página Sobre Nós.',
      fields: [],
      isRedirect: true,
      redirectTo: 'sobre',
    },
    {
      key: 'redirect_sede',
      title: 'Nossa Sede',
      description: 'Endereço e imagens da sede exibidos na home. Editável em Contato.',
      fields: [],
      isRedirect: true,
      redirectTo: 'contato',
    },
  ],
  sobre: [
    {
      key: 'sobre_hero',
      title: 'Hero / Capa',
      description: 'Textos da capa da página Sobre Nós',
      fields: [
        { name: 'badge', label: 'Badge (ex: Quem Somos)' },
        { name: 'tagline', label: 'Tagline (ex: Administração · Educação · Seleção)' },
        { name: 'title', label: 'Título principal', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      ],
    },
    {
      key: 'home_about',
      title: 'Nossa História',
      description: 'Seção de história e fundador — compartilhada com a Home',
      fields: [
        { name: 'badge', label: 'Badge (rótulo)' },
        { name: 'title', label: 'Título da seção', type: 'textarea' },
        { name: 'quote', label: 'Citação em destaque', type: 'textarea' },
        { name: 'body', label: 'Texto principal', type: 'textarea' },
        { name: 'founder_name', label: 'Nome do fundador' },
        { name: 'founder_role', label: 'Cargo do fundador' },
        { name: 'image', label: 'Foto lateral (URL)', type: 'image', imageRec: '800×600px · Retrato ou Paisagem · JPG, PNG ou WebP · Máx 5MB' },
        { name: 'essence_title', label: 'Card — Título' },
        { name: 'essence_text', label: 'Card — Texto', type: 'textarea' },
      ],
    },
    {
      key: 'sobre_missao_visao',
      title: 'O que nos move todos os dias',
      description: 'Missão, visão e valores',
      fields: [
        { name: 'section_title', label: 'Título da seção (use \\n para quebras de linha)', type: 'textarea' },
        { name: 'description', label: 'Descrição (parágrafo)', type: 'textarea' },
        { name: 'missao_title', label: 'Card 1 — Rótulo (ex: Missão)' },
        { name: 'missao_text', label: 'Card 1 — Texto', type: 'textarea' },
        { name: 'visao_title', label: 'Card 2 — Rótulo (ex: Visão)' },
        { name: 'visao_text', label: 'Card 2 — Texto', type: 'textarea' },
        { name: 'valores_title', label: 'Card 3 — Rótulo (ex: Valores)' },
        { name: 'valores_list', label: 'Card 3 — Valores (um por linha)', type: 'words' },
      ],
    },
    {
      key: 'sobre_leaders',
      title: 'Quem está à frente da estratégia',
      description: 'Perfis dos líderes exibidos na seção de liderança',
      fields: [],
      isLeaders: true,
    },
    {
      key: 'sobre_localizacao',
      title: 'Nossa Sede',
      description: 'Endereço, mapa e fotos do carousel',
      fields: [
        { name: 'building_name', label: 'Nome do prédio (ex: Rolf Colin Corporate)' },
        { name: 'city', label: 'Cidade (ex: Joinville, SC)' },
        { name: 'address', label: 'Endereço de exibição (pode usar \\n)', type: 'textarea' },
        { name: 'maps_link', label: 'Link "Como chegar" (Google Maps)', type: 'url' },
        { name: 'maps_embed', label: 'URL do mapa incorporado (iFrame src)', type: 'url' },
        { name: 'carousel_images', label: 'Fotos do carousel (uma URL por linha)', type: 'textarea', placeholder: 'https://...\nhttps://...' },
      ],
    },
    {
      key: 'sobre_cta',
      title: 'CTA — Fale com a gente',
      description: 'Bloco de chamada para ação no final da página',
      fields: [
        { name: 'title', label: 'Texto do bloco', type: 'textarea' },
        { name: 'button_text', label: 'Texto do botão' },
        { name: 'button_href', label: 'Link do botão (WhatsApp ou URL)', type: 'url' },
      ],
    },
  ],
  servicos: [
    {
      key: 'servicos_hero',
      title: 'Hero / Capa',
      description: 'Textos da capa da página de Serviços',
      fields: [
        { name: 'badge', label: 'Badge (ex: Nossas Soluções)' },
        { name: 'tagline', label: 'Tagline (ex: Hotelaria · Gastronomia · Eventos)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
        { name: 'hero_tags', label: 'Tags (uma por linha)', type: 'words', placeholder: 'Ex: 12 Pilares de Gestão' },
      ],
    },
    {
      key: 'servicos_intro',
      title: 'Administração Hoteleira — Cabeçalho',
      description: 'Título e descrição da seção dos 12 pilares',
      fields: [
        { name: 'badge', label: 'Badge (ex: Nossa Expertise)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
        { name: 'description', label: 'Descrição lateral', type: 'textarea' },
      ],
    },
    {
      key: 'servicos_pilares',
      title: 'Os 12 Pilares de Gestão',
      description: 'Cards individuais de cada pilar — título, tópicos, texto de rodapé',
      fields: [],
      isPilares: true,
    },
    {
      key: 'redirect_academia_servicos',
      title: 'Educação Corporativa',
      description: 'Seção de treinamentos e eventos da Academia Dozze.',
      fields: [],
      isRedirect: true,
      redirectTo: 'academia',
    },
    {
      key: 'redirect_recrutamento_servicos',
      title: 'Seleção Estratégica de Lideranças',
      description: 'Seção de recrutamento incorporada na página de serviços.',
      fields: [],
      isRedirect: true,
      redirectTo: 'recrutamento',
    },
    {
      key: 'servicos_diferenciais_intro',
      title: 'Diferenciais — Cabeçalho',
      description: 'Badge, título, descrição e citação da seção de diferenciais',
      fields: [
        { name: 'badge', label: 'Badge (ex: Diferenciais)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'description', label: 'Descrição', type: 'textarea' },
        { name: 'quote', label: 'Citação (sem aspas — adicionadas automaticamente)', type: 'textarea' },
      ],
    },
    {
      key: 'servicos_diferenciais',
      title: 'Diferenciais — Cards',
      description: 'Cards individuais de cada diferencial',
      fields: [],
      isDiffs: true,
    },
    {
      key: 'servicos_cta',
      title: 'CTA Final',
      description: 'Bloco de chamada para ação no final da página',
      fields: [
        { name: 'badge', label: 'Badge (ex: Próximo passo)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'description', label: 'Descrição', type: 'textarea' },
        { name: 'trust1_label', label: 'Destaque 1 — Número/Label' }, { name: 'trust1_sub', label: 'Destaque 1 — Subtexto' },
        { name: 'trust2_label', label: 'Destaque 2 — Número/Label' }, { name: 'trust2_sub', label: 'Destaque 2 — Subtexto' },
        { name: 'trust3_label', label: 'Destaque 3 — Número/Label' }, { name: 'trust3_sub', label: 'Destaque 3 — Subtexto' },
        { name: 'btn1_text', label: 'Botão 1 — Texto' }, { name: 'btn1_href', label: 'Botão 1 — Link', type: 'url' },
        { name: 'btn2_text', label: 'Botão 2 — Texto' }, { name: 'btn2_href', label: 'Botão 2 — Link', type: 'url' },
        { name: 'footer_note', label: 'Nota de rodapé' },
      ],
    },
  ],
  academia: [
    {
      key: 'academia_hero',
      title: 'Hero / Capa',
      description: 'Textos, badge e botões da capa da Academia',
      fields: [
        { name: 'badge', label: 'Badge (ex: EDUCAÇÃO CORPORATIVA)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
        { name: 'cta_text', label: 'Botão 1 — Texto' },
        { name: 'cta_href', label: 'Botão 1 — Link', type: 'url' },
        { name: 'cta2_text', label: 'Botão 2 — Texto (ex: VER PRÓXIMOS EVENTOS)' },
      ],
    },
    {
      key: 'academia_sobre',
      title: 'Sobre a Academia',
      description: 'Textos introdutórios e os 6 diferenciais da seção "Formação que nasce da operação real"',
      fields: [
        { name: 'badge', label: 'Badge (ex: Educação Corporativa DOZZE)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
        { name: 'body1', label: 'Parágrafo 1', type: 'textarea' },
        { name: 'body2', label: 'Parágrafo 2', type: 'textarea' },
        { name: 'body3', label: 'Parágrafo 3', type: 'textarea' },
        { name: 'diff1', label: 'Diferencial 1 — Texto' },
        { name: 'diff2', label: 'Diferencial 2 — Texto' },
        { name: 'diff3', label: 'Diferencial 3 — Texto' },
        { name: 'diff4', label: 'Diferencial 4 — Texto' },
        { name: 'diff5', label: 'Diferencial 5 — Texto' },
        { name: 'diff6', label: 'Diferencial 6 — Texto' },
      ],
    },
    {
      key: 'academia_metodologia',
      title: 'Metodologia — Cabeçalho',
      description: 'Badge e título da seção de metodologia',
      fields: [
        { name: 'badge', label: 'Badge (ex: Nossa Metodologia)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
      ],
    },
    {
      key: 'academia_metodologia_steps',
      title: 'Metodologia — Passos',
      description: 'Os 4 passos da metodologia (número, título, descrição)',
      fields: [],
      isMethodologySteps: true,
    },
    {
      key: 'academia_programas',
      title: 'Programas — Cabeçalho',
      description: 'Badge e título da seção de programas',
      fields: [
        { name: 'badge', label: 'Badge (ex: Nossos Programas)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
      ],
    },
    {
      key: 'academia_programas_list',
      title: 'Programas — Cards',
      description: 'Cards dos programas da Academia (título, descrição, tópicos, link)',
      fields: [],
      isProgramas: true,
    },
    {
      key: 'academia_eventos_intro',
      title: 'Agenda — Cabeçalho',
      description: 'Badge e título da seção de eventos/agenda',
      fields: [
        { name: 'badge', label: 'Badge (ex: Agenda 2026)' },
        { name: 'title', label: 'Título (ex: Palestras & Workshops)' },
      ],
    },
    {
      key: 'academia_events',
      title: 'Palestras & Workshops',
      description: 'Gerencie os treinamentos exibidos na agenda da Academia',
      fields: [],
      isEvents: true,
    },
    {
      key: 'academia_cta',
      title: 'CTA Final',
      description: 'Bloco de chamada para ação no final da página da Academia',
      fields: [
        { name: 'badge', label: 'Badge (ex: Vamos conversar)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'description', label: 'Descrição', type: 'textarea' },
        { name: 'btn_text', label: 'Botão — Texto' },
        { name: 'btn_href', label: 'Botão — Link', type: 'url' },
      ],
    },
  ],
  recrutamento: [
    {
      key: 'recrutamento_hero',
      title: 'Hero / Capa',
      description: 'Badge, título, subtítulo, botões e estatísticas da capa',
      fields: [
        { name: 'badge', label: 'Badge (ex: Executive Hunting)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
        { name: 'cta1_text', label: 'Botão 1 — Texto' },
        { name: 'cta1_href', label: 'Botão 1 — Link', type: 'url' },
        { name: 'cta2_text', label: 'Botão 2 — Texto' },
        { name: 'cta2_href', label: 'Botão 2 — Link' },
        { name: 'stat1_value', label: 'Estatística 1 — Valor (ex: 48h)' }, { name: 'stat1_label', label: 'Estatística 1 — Descrição' },
        { name: 'stat2_value', label: 'Estatística 2 — Valor (ex: 100%)' }, { name: 'stat2_label', label: 'Estatística 2 — Descrição' },
        { name: 'stat3_value', label: 'Estatística 3 — Valor (ex: Garantia)' }, { name: 'stat3_label', label: 'Estatística 3 — Descrição' },
      ],
    },
    {
      key: 'recrutamento_problema',
      title: 'O Desafio — Seção "Contratação Errada"',
      description: 'Badge, título, subtítulo e os 3 pain points',
      fields: [
        { name: 'badge', label: 'Badge (ex: O Desafio)' },
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
        { name: 'point1_title', label: 'Card 1 — Título' }, { name: 'point1_desc', label: 'Card 1 — Descrição', type: 'textarea' },
        { name: 'point2_title', label: 'Card 2 — Título' }, { name: 'point2_desc', label: 'Card 2 — Descrição', type: 'textarea' },
        { name: 'point3_title', label: 'Card 3 — Título' }, { name: 'point3_desc', label: 'Card 3 — Descrição', type: 'textarea' },
      ],
    },
    {
      key: 'recrutamento_processo',
      title: 'Metodologia — Cabeçalho',
      description: 'Badge e título da seção do processo seletivo',
      fields: [
        { name: 'badge', label: 'Badge (ex: Metodologia)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
      ],
    },
    {
      key: 'recrutamento_processo_steps',
      title: 'Metodologia — Etapas',
      description: 'As etapas do processo seletivo (número, título, descrição, detalhe)',
      fields: [],
      isRecrutamentoSteps: true,
    },
    {
      key: 'recrutamento_diferenciais',
      title: 'Diferenciais — Cabeçalho',
      description: 'Badge e título da seção "Por que a DOZZE"',
      fields: [
        { name: 'badge', label: 'Badge (ex: Por que a DOZZE)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
      ],
    },
    {
      key: 'recrutamento_diferenciais_cards',
      title: 'Diferenciais — Cards',
      description: 'Cards de diferenciais do recrutamento DOZZE',
      fields: [],
      isRecrutamentoDiffs: true,
    },
    {
      key: 'recrutamento_posicoes',
      title: 'Posições — Cabeçalho e texto',
      description: 'Badge, título, descrição e link da seção de posições',
      fields: [
        { name: 'badge', label: 'Badge (ex: Posições)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
        { name: 'description', label: 'Descrição', type: 'textarea' },
        { name: 'cta_text', label: 'Botão — Texto (ex: FALAR COM A EQUIPE)' },
        { name: 'cta_href', label: 'Botão — Link (WhatsApp ou URL)', type: 'url' },
      ],
    },
    {
      key: 'recrutamento_posicoes_list',
      title: 'Posições — Lista de cargos',
      description: 'Cargos exibidos na tabela de posições que a DOZZE recruta',
      fields: [],
      isRecrutamentoPositions: true,
    },
    {
      key: 'recrutamento_vagas_intro',
      title: 'Vagas Abertas — Cabeçalho',
      description: 'Badge, título e descrição da seção de vagas abertas',
      fields: [
        { name: 'badge', label: 'Badge (ex: Processos Abertos)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
        { name: 'description', label: 'Descrição', type: 'textarea' },
      ],
    },
    {
      key: 'redirect_vagas_recrutamento',
      title: 'Vagas Abertas — Gerenciar vagas',
      description: 'As vagas exibidas no carrossel vêm das vagas cadastradas no painel. Acesse a aba de Vagas para criar, editar ou desativar vagas.',
      fields: [],
      isRedirect: true,
      redirectTo: 'vagas',
    },
    {
      key: 'recrutamento_banco_talentos',
      title: 'Banco de Talentos',
      description: 'Todos os textos da seção de banco de talentos e do card de envio de currículo',
      fields: [
        { name: 'badge', label: 'Badge (ex: Banco de Talentos)' },
        { name: 'title', label: 'Título (use \\n para segunda linha em destaque)', type: 'textarea' },
        { name: 'body1', label: 'Parágrafo 1', type: 'textarea' },
        { name: 'body2', label: 'Parágrafo 2', type: 'textarea' },
        { name: 'areas_list', label: 'Áreas de atuação (uma por linha)', type: 'textarea' },
        { name: 'card_badge', label: 'Card — Badge (ex: Envie seu perfil)' },
        { name: 'card_title', label: 'Card — Título' },
        { name: 'card_body', label: 'Card — Texto introdutório', type: 'textarea' },
        { name: 'card_items', label: 'Card — Tópicos (um por linha)', type: 'textarea' },
        { name: 'card_btn_text', label: 'Card — Texto do botão' },
        { name: 'card_footer_note', label: 'Card — Nota de rodapé' },
      ],
    },
    {
      key: 'recrutamento_cta',
      title: 'CTA Final',
      description: 'Bloco de chamada para ação no final da página',
      fields: [
        { name: 'badge', label: 'Badge (ex: Próximo passo)' },
        { name: 'title_line1', label: 'Título — Linha 1 (ex: Sua próxima)' },
        { name: 'title_line2', label: 'Título — Linha 2 em destaque (ex: grande contratação)' },
        { name: 'title_line3', label: 'Título — Linha 3 (ex: começa aqui.)' },
        { name: 'body', label: 'Texto', type: 'textarea' },
        { name: 'btn1_text', label: 'Botão 1 — Texto' }, { name: 'btn1_href', label: 'Botão 1 — Link', type: 'url' },
        { name: 'btn2_text', label: 'Botão 2 — Texto' }, { name: 'btn2_href', label: 'Botão 2 — Link', type: 'url' },
        { name: 'trust1', label: 'Item de confiança 1' },
        { name: 'trust2', label: 'Item de confiança 2' },
        { name: 'trust3', label: 'Item de confiança 3' },
      ],
    },
    {
      key: 'recrutamento_modal',
      title: 'Formulário — Banco de Talentos / Candidatura',
      description: 'Textos do modal de envio de currículo e as listas de opções dos campos',
      fields: [
        { name: 'title', label: 'Título do modal (ex: Envie seu currículo)' },
        { name: 'success_title', label: 'Sucesso — Título' },
        { name: 'success_body', label: 'Sucesso — Texto', type: 'textarea' },
        { name: 'success_note', label: 'Sucesso — Nota (ex: Prazo de resposta: até 48h úteis)' },
        { name: 'footer_note', label: 'Rodapé do formulário (ex: Processo 100% confidencial)' },
        { name: 'submit_text', label: 'Texto do botão enviar (ex: Enviar)' },
        { name: 'areas_list', label: 'Áreas de interesse (uma por linha)', type: 'textarea' },
        { name: 'geo_list', label: 'Opções de disponibilidade geográfica (uma por linha)', type: 'textarea' },
        { name: 'salary_list', label: 'Faixas salariais (uma por linha)', type: 'textarea' },
      ],
    },
  ],
  contato: [
    {
      key: 'contato_hero',
      title: 'Hero / Capa',
      description: 'Título e subtítulo da capa da página de Contato',
      fields: [
        { name: 'title', label: 'Título', type: 'textarea' },
        { name: 'subtitle', label: 'Subtítulo', type: 'textarea' },
      ],
    },
  ],
  global: [
    {
      key: 'whatsapp',
      title: 'WhatsApp',
      description: 'Número do WhatsApp — ao alterar aqui, todos os links do site são atualizados automaticamente',
      fields: [
        { name: 'number', label: 'Número (com DDI e DDD, sem + nem espaços)', placeholder: '554730302218' },
      ],
    },
    {
      key: 'contact',
      title: 'Contato / Rodapé',
      description: 'Informações de contato exibidas no rodapé e na página de contato',
      fields: [
        { name: 'phone', label: 'Telefone' },
        { name: 'email', label: 'E-mail' },
        { name: 'address', label: 'Endereço curto (rodapé)' },
        { name: 'address_full', label: 'Endereço completo (página Contato)' },
      ],
    },
  ],
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function WordsEditor({ value, placeholder, onChange }: { value: string; placeholder?: string; onChange: (v: string) => void }) {
  const words = value ? value.split('\n').map(w => w.trim()).filter(Boolean) : []
  const [draft, setDraft] = useState('')
  const [editingIdx, setEditingIdx] = useState<number | null>(null)
  const [editingVal, setEditingVal] = useState('')
  const base = 'bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-3 py-2 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'

  function update(newWords: string[]) {
    onChange(newWords.join('\n'))
  }

  function addWord() {
    const w = draft.trim()
    if (!w) return
    update([...words, w])
    setDraft('')
  }

  function deleteWord(i: number) {
    update(words.filter((_, idx) => idx !== i))
    if (editingIdx === i) setEditingIdx(null)
  }

  function startEdit(i: number) {
    setEditingIdx(i)
    setEditingVal(words[i])
  }

  function confirmEdit(i: number) {
    const w = editingVal.trim()
    if (!w) { deleteWord(i); setEditingIdx(null); return }
    update(words.map((word, idx) => idx === i ? w : word))
    setEditingIdx(null)
  }

  return (
    <div className="space-y-2">
      {/* Word list */}
      <div className="space-y-1">
        {words.length === 0 && (
          <p className="text-[var(--adm-text-20)] text-xs italic px-1">Nenhuma palavra cadastrada</p>
        )}
        {words.map((word, i) => (
          <div key={i} className="flex items-center gap-2">
            {editingIdx === i ? (
              <>
                <input
                  autoFocus
                  value={editingVal}
                  onChange={(e) => setEditingVal(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') confirmEdit(i); if (e.key === 'Escape') setEditingIdx(null) }}
                  className={`${base} flex-1`}
                />
                <button type="button" onClick={() => confirmEdit(i)}
                  className="px-3 py-2 bg-[#C8F135] text-[#04161F] text-xs font-black tracking-widest uppercase hover:bg-white transition-colors shrink-0">
                  OK
                </button>
                <button type="button" onClick={() => setEditingIdx(null)}
                  className="px-3 py-2 text-xs font-bold tracking-widest uppercase transition-colors shrink-0"
                  style={{ background: 'var(--adm-surface)', color: 'var(--adm-text-60)' }}>
                  ✕
                </button>
              </>
            ) : (
              <>
                <div className="flex-1 flex items-center gap-2 px-3 py-2 border border-[var(--adm-border)] bg-[var(--adm-surface)]">
                  <span className="w-2 h-2 rounded-full bg-[#C8F135] shrink-0" />
                  <span className="text-[var(--adm-text)] text-sm font-medium">{word}</span>
                </div>
                <button type="button" onClick={() => startEdit(i)}
                  className="px-3 py-2 text-xs font-bold tracking-widest uppercase transition-colors shrink-0"
                  style={{ background: 'var(--adm-surface)', color: 'var(--adm-text-60)' }}>
                  Editar
                </button>
                <button type="button" onClick={() => deleteWord(i)}
                  className="px-3 py-2 text-xs font-bold tracking-widest uppercase transition-colors shrink-0 hover:bg-red-500/20"
                  style={{ background: 'var(--adm-surface)', color: 'var(--adm-text-60)' }}>
                  Excluir
                </button>
              </>
            )}
          </div>
        ))}
      </div>
      {/* Add new */}
      <div className="flex items-center gap-2">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addWord() } }}
          placeholder={placeholder ?? 'Nova palavra...'}
          className={`${base} flex-1`}
        />
        <button type="button" onClick={addWord}
          className="px-4 py-2 bg-[#C8F135] text-[#04161F] text-xs font-black tracking-widest uppercase hover:bg-white transition-colors shrink-0">
          + Adicionar
        </button>
      </div>
    </div>
  )
}

function ImageUploadField({ field, value, onChange }: { field: FieldDef; value: string; onChange: (v: string) => void }) {
  const [uploading, setUploading] = useState(false)
  const [uploadError, setUploadError] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  async function handleFile(file: File) {
    setUploadError('')
    const allowed = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif']
    if (!allowed.includes(file.type)) { setUploadError('Formato inválido. Use JPG, PNG ou WebP.'); return }
    if (file.size > 5 * 1024 * 1024) { setUploadError('Arquivo muito grande. Máximo 5MB.'); return }
    setUploading(true)
    const fd = new FormData()
    fd.append('file', file)
    const res = await fetch('/api/upload', { method: 'POST', body: fd })
    const data = await res.json()
    setUploading(false)
    if (data.url) { onChange(data.url) } else { setUploadError(data.error ?? 'Erro no upload.') }
  }

  function onInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file) handleFile(file)
    e.target.value = ''
  }

  function onDrop(e: React.DragEvent) {
    e.preventDefault(); setDragOver(false)
    const file = e.dataTransfer.files?.[0]
    if (file) handleFile(file)
  }

  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'

  return (
    <div className="space-y-2">
      {/* Upload zone */}
      <div
        className="border-2 border-dashed transition-colors cursor-pointer"
        style={{ borderColor: dragOver ? 'var(--adm-active)' : 'var(--adm-border)', backgroundColor: dragOver ? 'rgba(200,241,53,0.04)' : 'var(--adm-input-bg)' }}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
        onDragLeave={() => setDragOver(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
      >
        <input ref={inputRef} type="file" accept=".jpg,.jpeg,.png,.webp,.gif" className="hidden" onChange={onInputChange} />
        {value ? (
          <div className="relative group">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="preview" className="w-full max-h-48 object-contain" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <span className="text-white text-xs font-bold tracking-widest">{uploading ? 'ENVIANDO...' : 'TROCAR IMAGEM'}</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-6 px-4">
            {uploading ? (
              <Loader2 size={20} className="animate-spin" style={{ color: 'var(--adm-text-30)' }} />
            ) : (
              <Upload size={18} style={{ color: 'var(--adm-text-30)' }} />
            )}
            <p className="text-xs font-bold tracking-widest text-center" style={{ color: 'var(--adm-text-50)' }}>
              {uploading ? 'Enviando...' : 'Arraste ou clique para enviar'}
            </p>
          </div>
        )}
      </div>

      {/* Recommendation */}
      {field.imageRec && (
        <p className="text-[10px] tracking-wide" style={{ color: 'var(--adm-text-30)' }}>
          Recomendado: {field.imageRec}
        </p>
      )}

      {/* Error */}
      {uploadError && <p className="text-[10px] text-red-400">{uploadError}</p>}

      {/* URL input (manual override) */}
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={field.placeholder ?? 'https://... ou /caminho/imagem.jpg'}
        className={base}
      />
    </div>
  )
}

function FieldInput({ field, value, onChange }: { field: FieldDef; value: string; onChange: (v: string) => void }) {
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'

  if (field.type === 'words') {
    return <WordsEditor value={value} placeholder={field.placeholder} onChange={onChange} />
  }

  if (field.type === 'textarea') {
    return <textarea rows={3} value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} className={`${base} resize-y`} />
  }

  if (field.type === 'select' && field.options) {
    return (
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${base} cursor-pointer`} style={{ background: 'var(--adm-input-bg)' }}>
        {field.options.map((opt) => (
          <option key={opt.value} value={opt.value} style={{ background: 'var(--adm-bg)' }}>{opt.label}</option>
        ))}
      </select>
    )
  }

  if (field.type === 'image') {
    return <ImageUploadField field={field} value={value} onChange={onChange} />
  }

  return (
    <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} className={base} />
  )
}

const EMPTY_LEADER: Leader = { name: '', role: '', image: '', bio: '', credentials: '', linkedin: '', email: '' }

const LEADER_FIELDS: FieldDef[] = [
  { name: 'name', label: 'Nome', placeholder: 'ROBSON REIS' },
  { name: 'role', label: 'Cargo', placeholder: 'Founder & CEO | CRA/SC 6-02531' },
  { name: 'image', label: 'Foto (URL)', type: 'image', imageRec: '400×400px · Quadrada · JPG, PNG ou WebP · Máx 5MB' },
  { name: 'bio', label: 'Bio / Descrição', type: 'textarea' },
  { name: 'credentials', label: 'Expertise (uma por linha)', type: 'textarea' },
  { name: 'linkedin', label: 'LinkedIn (URL)', type: 'url' },
  { name: 'email', label: 'E-mail' },
]

function LeadersEditor({ leaders, onChange }: { leaders: Leader[]; onChange: (l: Leader[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(leaders.length > 0 ? 0 : null)

  return (
    <div className="space-y-2">
      {leaders.map((leader, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{leader.name || `Líder ${i + 1}`}</span>
            <div className="flex items-center gap-3">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(leaders.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              {LEADER_FIELDS.map((f) => (
                <div key={f.name} className="space-y-1">
                  <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">{f.label}</label>
                  <FieldInput field={f} value={(leader as unknown as Record<string, string>)[f.name] ?? ''}
                    onChange={(v) => onChange(leaders.map((l, idx) => (idx === i ? { ...l, [f.name]: v } : l)))} />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...leaders, { ...EMPTY_LEADER }]); setExpanded(leaders.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar líder
      </button>
    </div>
  )
}

const EMPTY_EVENT: TrainingEvent = {
  date: '', month: '', title: '', description: '', speaker: '', speakerRole: '',
  format: 'presencial', location: '', duration: '', category: '', thumb: '', cta_href: '',
}

const EVENT_FIELDS: FieldDef[] = [
  { name: 'title', label: 'Título', type: 'textarea' },
  { name: 'description', label: 'Descrição' },
  { name: 'date', label: 'Dia', placeholder: '18' },
  { name: 'month', label: 'Mês (abreviado)', placeholder: 'ABR' },
  { name: 'category', label: 'Categoria', placeholder: 'Liderança' },
  { name: 'format', label: 'Formato', type: 'select', options: [{ value: 'presencial', label: 'Presencial' }, { value: 'online', label: 'Online' }] },
  { name: 'location', label: 'Local', placeholder: 'Balneário Camboriú, SC' },
  { name: 'duration', label: 'Duração', placeholder: '4h' },
  { name: 'speaker', label: 'Palestrante' },
  { name: 'speakerRole', label: 'Cargo do palestrante' },
  { name: 'thumb', label: 'Imagem (URL)', type: 'image', imageRec: '800×450px · Paisagem (16:9) · JPG, PNG ou WebP · Máx 5MB' },
  { name: 'cta_href', label: 'Link de inscrição', type: 'url' },
]

function EventsEditor({ events, onChange }: { events: TrainingEvent[]; onChange: (e: TrainingEvent[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(events.length > 0 ? 0 : null)

  return (
    <div className="space-y-2">
      {events.map((event, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <div className="flex items-center gap-3 min-w-0">
              <span className={`shrink-0 px-1.5 py-0.5 text-[9px] font-bold tracking-widest rounded ${event.format === 'online' ? 'bg-blue-600/30 text-blue-400' : 'bg-[#C8F135]/20 text-[var(--adm-active)]'}`}>
                {event.format === 'online' ? 'ONLINE' : 'PRESENCIAL'}
              </span>
              <span className="text-[var(--adm-text)] font-medium text-sm truncate">{event.title || `Treinamento ${i + 1}`}</span>
              {event.date && event.month && <span className="text-[var(--adm-text-30)] text-xs shrink-0">{event.date} {event.month}</span>}
            </div>
            <div className="flex items-center gap-3 shrink-0 ml-2">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(events.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3 bg-[var(--adm-surface)]">
              {EVENT_FIELDS.map((f) => (
                <div key={f.name} className={`space-y-1 ${f.type === 'textarea' || f.name === 'thumb' || f.name === 'cta_href' ? 'md:col-span-2' : ''}`}>
                  <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">{f.label}</label>
                  <FieldInput field={f} value={(event as unknown as Record<string, string>)[f.name] ?? ''}
                    onChange={(v) => onChange(events.map((e, idx) => (idx === i ? { ...e, [f.name]: v } : e)))} />
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...events, { ...EMPTY_EVENT }]); setExpanded(events.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar treinamento
      </button>
    </div>
  )
}

const EMPTY_PILAR: ServicePilar = { title: '', subtitle: '', description: '', features: '', footerText: '' }

function PilaresEditor({ pilares, onChange }: { pilares: ServicePilar[]; onChange: (p: ServicePilar[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {pilares.map((p, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{p.title || `Pilar ${String(i + 1).padStart(2, '0')}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(pilares.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              {([
                { name: 'title', label: 'Título' },
                { name: 'subtitle', label: 'Subtítulo (ex: Asset Management)', optional: true },
                { name: 'description', label: 'Descrição', rows: 3 },
                { name: 'features', label: 'Tópicos (um por linha)', rows: 5 },
                { name: 'footerText', label: 'Texto de rodapé (italics)', rows: 2 },
              ] as { name: keyof ServicePilar; label: string; rows?: number; optional?: boolean }[]).map(({ name, label, rows }) => (
                <div key={name} className="space-y-1">
                  <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">{label}</label>
                  {rows ? (
                    <textarea rows={rows} value={p[name]} onChange={(e) => onChange(pilares.map((item, idx) => idx === i ? { ...item, [name]: e.target.value } : item))}
                      className={`${base} resize-y`} />
                  ) : (
                    <input type="text" value={p[name]} onChange={(e) => onChange(pilares.map((item, idx) => idx === i ? { ...item, [name]: e.target.value } : item))}
                      className={base} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...pilares, { ...EMPTY_PILAR }]); setExpanded(pilares.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar pilar
      </button>
    </div>
  )
}

const EMPTY_DIFF: ServiceDiff = { title: '', description: '' }

function DifsEditor({ diffs, onChange }: { diffs: ServiceDiff[]; onChange: (d: ServiceDiff[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {diffs.map((d, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{d.title || `Diferencial ${i + 1}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(diffs.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Título</label>
                <input type="text" value={d.title} onChange={(e) => onChange(diffs.map((item, idx) => idx === i ? { ...item, title: e.target.value } : item))} className={base} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Descrição</label>
                <textarea rows={3} value={d.description} onChange={(e) => onChange(diffs.map((item, idx) => idx === i ? { ...item, description: e.target.value } : item))} className={`${base} resize-y`} />
              </div>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...diffs, { ...EMPTY_DIFF }]); setExpanded(diffs.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar diferencial
      </button>
    </div>
  )
}

const EMPTY_METHODOLOGY_STEP: AcademiaMethodologyStep = { number: '', title: '', description: '' }

function MethodologyStepsEditor({ steps, onChange }: { steps: AcademiaMethodologyStep[]; onChange: (s: AcademiaMethodologyStep[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {steps.map((s, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{s.title || `Passo ${s.number || i + 1}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(steps.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Número (ex: 01)</label>
                <input type="text" value={s.number} onChange={(e) => onChange(steps.map((item, idx) => idx === i ? { ...item, number: e.target.value } : item))} className={base} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Título</label>
                <input type="text" value={s.title} onChange={(e) => onChange(steps.map((item, idx) => idx === i ? { ...item, title: e.target.value } : item))} className={base} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Descrição</label>
                <textarea rows={3} value={s.description} onChange={(e) => onChange(steps.map((item, idx) => idx === i ? { ...item, description: e.target.value } : item))} className={`${base} resize-y`} />
              </div>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...steps, { ...EMPTY_METHODOLOGY_STEP }]); setExpanded(steps.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar passo
      </button>
    </div>
  )
}

const EMPTY_PROGRAM: AcademiaProgram = { title: '', description: '', items: '', saiba_mais_href: '' }

function ProgramasEditor({ programas, onChange }: { programas: AcademiaProgram[]; onChange: (p: AcademiaProgram[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {programas.map((p, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{p.title || `Programa ${i + 1}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(programas.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Título</label>
                <input type="text" value={p.title} onChange={(e) => onChange(programas.map((item, idx) => idx === i ? { ...item, title: e.target.value } : item))} className={base} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Descrição</label>
                <textarea rows={3} value={p.description} onChange={(e) => onChange(programas.map((item, idx) => idx === i ? { ...item, description: e.target.value } : item))} className={`${base} resize-y`} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Tópicos (um por linha)</label>
                <textarea rows={4} value={p.items} onChange={(e) => onChange(programas.map((item, idx) => idx === i ? { ...item, items: e.target.value } : item))} className={`${base} resize-y`} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Link "Saiba Mais"</label>
                <input type="url" value={p.saiba_mais_href} onChange={(e) => onChange(programas.map((item, idx) => idx === i ? { ...item, saiba_mais_href: e.target.value } : item))} className={base} />
              </div>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...programas, { ...EMPTY_PROGRAM }]); setExpanded(programas.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar programa
      </button>
    </div>
  )
}

const EMPTY_RECRUTAMENTO_STEP: RecrutamentoStep = { number: '', title: '', description: '', detail: '' }

function RecrutamentoStepsEditor({ steps, onChange }: { steps: RecrutamentoStep[]; onChange: (s: RecrutamentoStep[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {steps.map((s, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{s.title || `Etapa ${s.number || i + 1}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(steps.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              {([
                { key: 'number', label: 'Número (ex: 01)', rows: 0 },
                { key: 'title', label: 'Título', rows: 0 },
                { key: 'description', label: 'Descrição', rows: 3 },
                { key: 'detail', label: 'Detalhe (texto em itálico)', rows: 3 },
              ] as { key: keyof RecrutamentoStep; label: string; rows: number }[]).map(({ key, label, rows }) => (
                <div key={key} className="space-y-1">
                  <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">{label}</label>
                  {rows ? (
                    <textarea rows={rows} value={s[key]} onChange={(e) => onChange(steps.map((item, idx) => idx === i ? { ...item, [key]: e.target.value } : item))} className={`${base} resize-y`} />
                  ) : (
                    <input type="text" value={s[key]} onChange={(e) => onChange(steps.map((item, idx) => idx === i ? { ...item, [key]: e.target.value } : item))} className={base} />
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...steps, { ...EMPTY_RECRUTAMENTO_STEP }]); setExpanded(steps.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar etapa
      </button>
    </div>
  )
}

const EMPTY_RECRUTAMENTO_DIFF: RecrutamentoDiff = { title: '', description: '' }

function RecrutamentoDiffsEditor({ diffs, onChange }: { diffs: RecrutamentoDiff[]; onChange: (d: RecrutamentoDiff[]) => void }) {
  const [expanded, setExpanded] = useState<number | null>(0)
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {diffs.map((d, i) => (
        <div key={i} className="border border-[var(--adm-border)] overflow-hidden">
          <button type="button" onClick={() => setExpanded(expanded === i ? null : i)}
            className="w-full flex items-center justify-between px-4 py-3 bg-[var(--adm-surface)] hover:bg-[var(--adm-surface-hover)] transition-colors text-left">
            <span className="text-[var(--adm-text)] font-medium text-sm">{d.title || `Diferencial ${i + 1}`}</span>
            <div className="flex items-center gap-3 shrink-0">
              <button type="button" onClick={(e) => { e.stopPropagation(); onChange(diffs.filter((_, idx) => idx !== i)); setExpanded(null) }}
                className="text-red-400 hover:text-red-300 transition-colors p-1"><Trash2 size={13} /></button>
              {expanded === i ? <ChevronUp size={14} className="text-[var(--adm-text-40)]" /> : <ChevronDown size={14} className="text-[var(--adm-text-40)]" />}
            </div>
          </button>
          {expanded === i && (
            <div className="p-4 space-y-3 bg-[var(--adm-surface)]">
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Título</label>
                <input type="text" value={d.title} onChange={(e) => onChange(diffs.map((item, idx) => idx === i ? { ...item, title: e.target.value } : item))} className={base} />
              </div>
              <div className="space-y-1">
                <label className="text-[var(--adm-text-40)] text-xs tracking-widest uppercase">Descrição</label>
                <textarea rows={3} value={d.description} onChange={(e) => onChange(diffs.map((item, idx) => idx === i ? { ...item, description: e.target.value } : item))} className={`${base} resize-y`} />
              </div>
            </div>
          )}
        </div>
      ))}
      <button type="button" onClick={() => { onChange([...diffs, { ...EMPTY_RECRUTAMENTO_DIFF }]); setExpanded(diffs.length) }}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar diferencial
      </button>
    </div>
  )
}

const EMPTY_POSITION: RecrutamentoPosition = { role: '', level: '' }

function RecrutamentoPositionsEditor({ positions, onChange }: { positions: RecrutamentoPosition[]; onChange: (p: RecrutamentoPosition[]) => void }) {
  const base = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-2.5 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'
  return (
    <div className="space-y-2">
      {positions.map((p, i) => (
        <div key={i} className="flex items-center gap-2">
          <input type="text" placeholder="Cargo (ex: Gerente Geral)" value={p.role}
            onChange={(e) => onChange(positions.map((item, idx) => idx === i ? { ...item, role: e.target.value } : item))}
            className={`${base} flex-1`} />
          <input type="text" placeholder="Nível (ex: Gestão)" value={p.level}
            onChange={(e) => onChange(positions.map((item, idx) => idx === i ? { ...item, level: e.target.value } : item))}
            style={{ width: '140px' }} className={base} />
          <button type="button" onClick={() => onChange(positions.filter((_, idx) => idx !== i))}
            className="text-red-400 hover:text-red-300 transition-colors p-2 shrink-0"><Trash2 size={13} /></button>
        </div>
      ))}
      <button type="button" onClick={() => onChange([...positions, { ...EMPTY_POSITION }])}
        className="flex items-center gap-2 px-4 py-2.5 border border-dashed border-[var(--adm-border-strong)] text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs tracking-widest transition-colors w-full justify-center">
        <Plus size={13} />Adicionar cargo
      </button>
    </div>
  )
}

function SectionCard({ section, flatValue, leadersValue, eventsValue, pilaresValue, diffsValue, methodologyStepsValue, programasValue, recrutamentoStepsValue, recrutamentoDiffsValue, recrutamentoPositionsValue, onFlatChange, onLeadersChange, onEventsChange, onPilaresChange, onDiffsChange, onMethodologyStepsChange, onProgramasChange, onRecrutamentoStepsChange, onRecrutamentoDiffsChange, onRecrutamentoPositionsChange, onSave, saving, saved, onNavigate }: {
  section: SectionDef; flatValue: Record<string, string>; leadersValue: Leader[]; eventsValue: TrainingEvent[]
  pilaresValue: ServicePilar[]; diffsValue: ServiceDiff[]
  methodologyStepsValue: AcademiaMethodologyStep[]; programasValue: AcademiaProgram[]
  recrutamentoStepsValue: RecrutamentoStep[]; recrutamentoDiffsValue: RecrutamentoDiff[]; recrutamentoPositionsValue: RecrutamentoPosition[]
  onFlatChange: (field: string, value: string) => void; onLeadersChange: (leaders: Leader[]) => void
  onEventsChange: (events: TrainingEvent[]) => void; onPilaresChange: (p: ServicePilar[]) => void; onDiffsChange: (d: ServiceDiff[]) => void
  onMethodologyStepsChange: (s: AcademiaMethodologyStep[]) => void; onProgramasChange: (p: AcademiaProgram[]) => void
  onRecrutamentoStepsChange: (s: RecrutamentoStep[]) => void; onRecrutamentoDiffsChange: (d: RecrutamentoDiff[]) => void; onRecrutamentoPositionsChange: (p: RecrutamentoPosition[]) => void
  onSave: () => void; saving: boolean; saved: boolean
  onNavigate: (page: PageId) => void
}) {
  if (section.isRedirect && section.redirectTo) {
    const targetLabel = PAGES.find((p) => p.id === section.redirectTo)?.label ?? section.redirectTo
    return (
      <div className="border border-dashed border-[var(--adm-border-strong)] p-6 space-y-4" style={{ background: 'var(--adm-surface)' }}>
        <div className="flex items-start gap-3">
          <span className="mt-0.5 w-2 h-2 rounded-full bg-[#C8F135] shrink-0" />
          <div>
            <h3 className="font-black tracking-wide" style={{ color: 'var(--adm-text)' }}>{section.title}</h3>
            {section.description && <p className="text-xs mt-1" style={{ color: 'var(--adm-text-40)' }}>{section.description}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3 pl-5">
          <p className="text-xs" style={{ color: 'var(--adm-text-50)' }}>
            Esta seção é gerenciada na página <strong style={{ color: 'var(--adm-text-80)' }}>{targetLabel}</strong>. As alterações feitas lá refletem automaticamente na home.
          </p>
        </div>
        <div className="pl-5">
          <button
            type="button"
            onClick={() => onNavigate(section.redirectTo!)}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors"
          >
            Editar em {targetLabel} <ArrowRight size={13} />
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-6 space-y-5">
      <div>
        <h3 className="font-black tracking-wide text-[var(--adm-text)]">{section.title}</h3>
        {section.description && <p className="text-[var(--adm-text-40)] text-xs mt-1">{section.description}</p>}
      </div>
      {section.isLeaders ? (
        <LeadersEditor leaders={leadersValue} onChange={onLeadersChange} />
      ) : section.isEvents ? (
        <EventsEditor events={eventsValue} onChange={onEventsChange} />
      ) : section.isPilares ? (
        <PilaresEditor pilares={pilaresValue} onChange={onPilaresChange} />
      ) : section.isDiffs ? (
        <DifsEditor diffs={diffsValue} onChange={onDiffsChange} />
      ) : section.isMethodologySteps ? (
        <MethodologyStepsEditor steps={methodologyStepsValue} onChange={onMethodologyStepsChange} />
      ) : section.isProgramas ? (
        <ProgramasEditor programas={programasValue} onChange={onProgramasChange} />
      ) : section.isRecrutamentoSteps ? (
        <RecrutamentoStepsEditor steps={recrutamentoStepsValue} onChange={onRecrutamentoStepsChange} />
      ) : section.isRecrutamentoDiffs ? (
        <RecrutamentoDiffsEditor diffs={recrutamentoDiffsValue} onChange={onRecrutamentoDiffsChange} />
      ) : section.isRecrutamentoPositions ? (
        <RecrutamentoPositionsEditor positions={recrutamentoPositionsValue} onChange={onRecrutamentoPositionsChange} />
      ) : (
        <div className="space-y-4">
          {section.fields.map((field) => (
            <div key={field.name} className="space-y-1.5">
              <label className="text-[var(--adm-text-50)] text-xs tracking-widest uppercase">{field.label}</label>
              <FieldInput field={field} value={flatValue[field.name] ?? ''} onChange={(v) => onFlatChange(field.name, v)} />
            </div>
          ))}
        </div>
      )}
      <button onClick={onSave} disabled={saving} className="flex items-center gap-2 px-5 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-60">
        {saved ? <><Check size={13} />Salvo!</> : <><Save size={13} />{saving ? 'Salvando...' : 'Salvar'}</>}
      </button>
    </div>
  )
}

// ── Vagas View ─────────────────────────────────────────────────────────────────

const APP_STATUS_LABELS: Record<string, string> = { novo: 'Novo', analisando: 'Analisando', aprovado: 'Aprovado', reprovado: 'Reprovado' }
const APP_STATUS_COLORS: Record<string, string> = {
  novo: 'bg-blue-500/20 text-blue-300', analisando: 'bg-yellow-500/20 text-yellow-300',
  aprovado: 'bg-[#C8F135]/20 text-[var(--adm-active)]', reprovado: 'bg-red-500/20 text-red-400',
}
const EMPTY_OPENING: Omit<JobOpening, 'id' | 'created_at'> = { title: '', area: '', location: 'Remoto/Nacional', type: 'CLT', description: '', requirements: '', status: 'active' }

function VagasView({ initialOpenings, initialApplications }: { initialOpenings: JobOpening[]; initialApplications: JobApplication[] }) {
  const [tab, setTab] = useState<'openings' | 'applications'>('openings')
  const [openings, setOpenings] = useState(initialOpenings)
  const [applications, setApplications] = useState(initialApplications)
  const [loading, setLoading] = useState(false)
  const [editingOpening, setEditingOpening] = useState<Partial<JobOpening> | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [appFilter, setAppFilter] = useState<string>('todos')

  async function loadData() {
    setLoading(true)
    const [o, a] = await Promise.all([fetch('/api/job-openings').then((r) => r.json()), fetch('/api/applications').then((r) => r.json())])
    setOpenings(o.openings ?? []); setApplications(a.applications ?? []); setLoading(false)
  }

  async function saveOpening() {
    if (!editingOpening?.title) return
    const isEdit = !!editingOpening.id
    await fetch(isEdit ? `/api/job-openings/${editingOpening.id}` : '/api/job-openings', {
      method: isEdit ? 'PUT' : 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(editingOpening),
    })
    setEditingOpening(null); setShowForm(false); await loadData()
  }

  async function deleteOpening(id: number) {
    if (!confirm('Excluir esta vaga?')) return
    await fetch(`/api/job-openings/${id}`, { method: 'DELETE' })
    setOpenings((prev) => prev.filter((o) => o.id !== id))
  }

  async function toggleStatus(opening: JobOpening) {
    const newStatus = opening.status === 'active' ? 'inactive' : 'active'
    await fetch(`/api/job-openings/${opening.id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: newStatus }) })
    setOpenings((prev) => prev.map((o) => o.id === opening.id ? { ...o, status: newStatus } : o))
  }

  async function updateAppStatus(id: number, status: string) {
    await fetch(`/api/applications/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status }) })
    setApplications((prev) => prev.map((a) => a.id === id ? { ...a, status: status as JobApplication['status'] } : a))
  }

  async function deleteApp(id: number) {
    if (!confirm('Excluir esta candidatura?')) return
    await fetch(`/api/applications/${id}`, { method: 'DELETE' })
    setApplications((prev) => prev.filter((a) => a.id !== id))
  }

  const filteredApps = appFilter === 'todos' ? applications : applications.filter((a) => a.status === appFilter)
  const inputCls = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-3 py-2 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-black tracking-wide text-[var(--adm-text-80)]">Vagas & Candidatos</h1>
          <p className="text-[var(--adm-text-30)] text-xs mt-1">Gerencie vagas em aberto e currículos recebidos.</p>
        </div>
        <button onClick={loadData} disabled={loading} className="flex items-center gap-2 px-3 py-2 text-[var(--adm-text-40)] hover:text-[var(--adm-text-60)] text-xs transition-colors">
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />Recarregar
        </button>
      </div>

      <div className="flex border-b border-[var(--adm-border)]">
        {(['openings', 'applications'] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-bold tracking-widest transition-colors border-b-2 -mb-[1px] ${tab === t ? 'text-[var(--adm-active)] border-[var(--adm-active)]' : 'text-[var(--adm-text-40)] border-transparent hover:text-[var(--adm-text-60)]'}`}>
            {t === 'openings' ? <><ClipboardList size={13} />VAGAS ({openings.length})</> : <><FileText size={13} />CURRÍCULOS ({applications.length})</>}
          </button>
        ))}
      </div>

      {tab === 'openings' && (
        <div className="space-y-4">
          <button onClick={() => { setEditingOpening({ ...EMPTY_OPENING }); setShowForm(true) }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors">
            <Plus size={13} />Nova Vaga
          </button>

          {showForm && editingOpening && (
            <div className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-[var(--adm-text)] font-bold text-sm">{editingOpening.id ? 'Editar Vaga' : 'Nova Vaga'}</h3>
                <button onClick={() => { setShowForm(false); setEditingOpening(null) }} className="text-[var(--adm-text-30)] hover:text-[var(--adm-text-60)] transition-colors"><X size={14} /></button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[{ key: 'title', label: 'Título *', placeholder: 'Gerente Geral' }, { key: 'area', label: 'Área', placeholder: 'Liderança & Diretoria' }, { key: 'location', label: 'Localização', placeholder: 'Balneário Camboriú, SC' }, { key: 'type', label: 'Tipo', placeholder: 'CLT' }].map(({ key, label, placeholder }) => (
                  <div key={key} className="space-y-1">
                    <label className="text-[var(--adm-text-40)] text-[10px] tracking-widest uppercase">{label}</label>
                    <input value={(editingOpening as Record<string, string>)[key] ?? ''} onChange={(e) => setEditingOpening((prev) => ({ ...prev, [key]: e.target.value }))} placeholder={placeholder} className={inputCls} />
                  </div>
                ))}
                {[{ key: 'description', label: 'Descrição' }, { key: 'requirements', label: 'Requisitos' }].map(({ key, label }) => (
                  <div key={key} className="space-y-1 md:col-span-2">
                    <label className="text-[var(--adm-text-40)] text-[10px] tracking-widest uppercase">{label}</label>
                    <textarea rows={3} value={(editingOpening as Record<string, string>)[key] ?? ''} onChange={(e) => setEditingOpening((prev) => ({ ...prev, [key]: e.target.value }))} className={`${inputCls} resize-y`} />
                  </div>
                ))}
              </div>
              <button onClick={saveOpening} className="flex items-center gap-2 px-5 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors">
                <Save size={13} />{editingOpening.id ? 'Salvar alterações' : 'Criar vaga'}
              </button>
            </div>
          )}

          {openings.length === 0 ? (
            <p className="text-[var(--adm-text-30)] text-sm py-8 text-center">Nenhuma vaga cadastrada ainda.</p>
          ) : (
            <div className="space-y-2">
              {openings.map((o) => (
                <div key={o.id} className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-4 flex items-start justify-between gap-4">
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[var(--adm-text)] font-bold text-sm">{o.title}</span>
                      <span className={`px-2 py-0.5 text-[9px] font-bold tracking-widest rounded-full ${o.status === 'active' ? 'bg-[#C8F135]/20 text-[var(--adm-active)]' : 'bg-[var(--adm-surface-hover)] text-[var(--adm-text-40)]'}`}>
                        {o.status === 'active' ? 'ATIVA' : 'INATIVA'}
                      </span>
                    </div>
                    <p className="text-[var(--adm-text-40)] text-xs">{[o.area, o.location, o.type].filter(Boolean).join(' · ')}</p>
                    {o.description && <p className="text-[var(--adm-text-30)] text-xs line-clamp-1">{o.description}</p>}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button onClick={() => toggleStatus(o)} className="text-[var(--adm-text-30)] hover:text-[var(--adm-active)] transition-colors p-1 text-xs">{o.status === 'active' ? '●' : '○'}</button>
                    <button onClick={() => { setEditingOpening({ ...o }); setShowForm(true) }} className="text-[var(--adm-text-30)] hover:text-[var(--adm-text-60)] transition-colors p-1"><Pencil size={12} /></button>
                    <button onClick={() => deleteOpening(o.id)} className="text-red-400/60 hover:text-red-400 transition-colors p-1"><Trash2 size={12} /></button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'applications' && (
        <div className="space-y-4">
          <div className="flex gap-2 flex-wrap">
            {['todos', 'novo', 'analisando', 'aprovado', 'reprovado'].map((f) => (
              <button key={f} onClick={() => setAppFilter(f)}
                className={`px-3 py-1.5 text-[10px] font-bold tracking-widest uppercase border transition-all ${appFilter === f ? 'bg-[#C8F135] text-[#04161F] border-[#C8F135]' : 'border-[var(--adm-border)] text-[var(--adm-text-40)] hover:border-[var(--adm-border-strong)] hover:text-[var(--adm-text-60)]'}`}>
                {f === 'todos' ? 'Todos' : APP_STATUS_LABELS[f]}
                {f === 'todos' ? ` (${applications.length})` : ` (${applications.filter((a) => a.status === f).length})`}
              </button>
            ))}
          </div>

          {filteredApps.length === 0 ? (
            <p className="text-[var(--adm-text-30)] text-sm py-8 text-center">Nenhum currículo recebido ainda.</p>
          ) : (
            <div className="space-y-2">
              {filteredApps.map((app) => (
                <div key={app.id} className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-4 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[var(--adm-text)] font-bold text-sm">{app.name}</span>
                        <span className={`px-2 py-0.5 text-[9px] font-bold tracking-widest rounded-full ${APP_STATUS_COLORS[app.status] ?? 'bg-[var(--adm-surface-hover)] text-[var(--adm-text-40)]'}`}>
                          {APP_STATUS_LABELS[app.status] ?? app.status}
                        </span>
                      </div>
                      <p className="text-[var(--adm-text-50)] text-xs">{app.email} · {app.phone}</p>
                      <p className="text-[var(--adm-text-40)] text-xs">{[app.desired_position, app.area].filter(Boolean).join(' — ')}</p>
                      {app.message && <p className="text-[var(--adm-text-30)] text-xs line-clamp-2 italic">{app.message}</p>}
                      <p className="text-[var(--adm-text-20)] text-[10px]">{new Date(app.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      {app.resume_filename && (
                        <a href={`/api/applications/${app.id}/resume`} className="flex items-center gap-1.5 px-3 py-1.5 bg-[var(--adm-surface-hover)] text-[var(--adm-text-60)] hover:bg-[#C8F135]/20 hover:text-[var(--adm-active)] text-[10px] font-bold tracking-widest transition-colors" title={app.resume_original_name}>
                          <Download size={11} />CV
                        </a>
                      )}
                      <button onClick={() => deleteApp(app.id)} className="text-red-400/60 hover:text-red-400 transition-colors p-1"><Trash2 size={12} /></button>
                    </div>
                  </div>
                  <div className="flex gap-1.5 flex-wrap">
                    {(['novo', 'analisando', 'aprovado', 'reprovado'] as const).map((s) => (
                      <button key={s} onClick={() => updateAppStatus(app.id, s)}
                        className={`px-2.5 py-1 text-[9px] font-bold tracking-widest uppercase rounded-full border transition-all ${app.status === s ? APP_STATUS_COLORS[s] + ' border-current' : 'border-[var(--adm-border)] text-[var(--adm-text-30)] hover:border-[var(--adm-border-strong)]'}`}>
                        {APP_STATUS_LABELS[s]}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ── Leads CRM View ─────────────────────────────────────────────────────────────

interface KanbanStage { id: string; label: string }

const DEFAULT_KANBAN_STAGES: KanbanStage[] = [
  { id: 'novo', label: 'Novo' },
  { id: 'contatado', label: 'Contatado' },
  { id: 'qualificado', label: 'Qualificado' },
  { id: 'descartado', label: 'Descartado' },
]

const KANBAN_COLORS = ['#1d4ed8', '#b45309', '#3f6212', '#3f3f46', '#be185d', '#6d28d9', '#065f46', '#c2410c']

function slugify(label: string) {
  return label.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '_').replace(/[^a-z0-9_]/g, '')
}

function LeadsView({ initialLeads }: { initialLeads: Lead[] }) {
  const [stages, setStages] = useState<KanbanStage[]>(DEFAULT_KANBAN_STAGES)
  const [leads, setLeads] = useState(initialLeads)
  const [loading, setLoading] = useState(false)
  const [dragLeadId, setDragLeadId] = useState<number | null>(null)
  const [dragOverStage, setDragOverStage] = useState<string | null>(null)
  const [editingStageId, setEditingStageId] = useState<string | null>(null)
  const [editLabel, setEditLabel] = useState('')
  const [addingStage, setAddingStage] = useState(false)
  const [newStageLabel, setNewStageLabel] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('dozze-crm-stages')
    if (saved) { try { setStages(JSON.parse(saved)) } catch {} }
  }, [])

  function persistStages(next: KanbanStage[]) {
    setStages(next)
    localStorage.setItem('dozze-crm-stages', JSON.stringify(next))
  }

  async function loadLeads() {
    setLoading(true)
    const res = await fetch('/api/leads')
    const data = await res.json()
    setLeads(data.leads ?? [])
    setLoading(false)
  }

  async function moveLeadToStage(leadId: number, stageId: string) {
    setLeads((prev) => prev.map((l) => l.id === leadId ? { ...l, status: stageId } : l))
    await fetch(`/api/leads/${leadId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: stageId }),
    })
  }

  async function deleteLead(id: number) {
    if (!confirm('Excluir este lead?')) return
    await fetch(`/api/leads/${id}`, { method: 'DELETE' })
    setLeads((prev) => prev.filter((l) => l.id !== id))
  }

  function addStage() {
    const label = newStageLabel.trim()
    if (!label) return
    let id = slugify(label) || `etapa_${Date.now()}`
    if (stages.find((s) => s.id === id)) id = `${id}_${Date.now()}`
    persistStages([...stages, { id, label }])
    setNewStageLabel('')
    setAddingStage(false)
  }

  function saveEditStage(stageId: string) {
    const label = editLabel.trim()
    if (!label) { setEditingStageId(null); return }
    persistStages(stages.map((s) => s.id === stageId ? { ...s, label } : s))
    setEditingStageId(null)
  }

  function deleteStage(stageId: string) {
    if (stages.length <= 1) { alert('Não é possível excluir a única etapa.'); return }
    const stageLeads = leads.filter((l) => l.status === stageId)
    const fallback = stages.find((s) => s.id !== stageId)!
    const msg = stageLeads.length > 0
      ? `Esta etapa tem ${stageLeads.length} lead(s). Eles serão movidos para "${fallback.label}". Confirmar?`
      : 'Excluir esta etapa?'
    if (!confirm(msg)) return
    stageLeads.forEach((l) => moveLeadToStage(l.id, fallback.id))
    persistStages(stages.filter((s) => s.id !== stageId))
  }

  function onDragOver(e: React.DragEvent, stageId: string) {
    e.preventDefault()
    setDragOverStage(stageId)
  }

  function onDrop(stageId: string) {
    if (dragLeadId !== null) {
      const lead = leads.find((l) => l.id === dragLeadId)
      if (lead && lead.status !== stageId) moveLeadToStage(dragLeadId, stageId)
    }
    setDragLeadId(null)
    setDragOverStage(null)
  }

  return (
    <div className="flex flex-col h-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between shrink-0">
        <div>
          <h1 className="text-lg font-black tracking-wide" style={{ color: 'var(--adm-text-80)' }}>CRM — Kanban</h1>
          <p className="text-xs mt-1" style={{ color: 'var(--adm-text-30)' }}>Arraste os cards para mover leads entre etapas. Clique no lápis para renomear uma etapa.</p>
        </div>
        <button onClick={loadLeads} disabled={loading} className="flex items-center gap-2 px-3 py-2 text-xs transition-colors" style={{ color: 'var(--adm-text-40)' }}>
          <RefreshCw size={12} className={loading ? 'animate-spin' : ''} />Recarregar
        </button>
      </div>

      {/* Kanban board */}
      <div className="flex gap-3 overflow-x-auto pb-4" style={{ minHeight: '70vh', alignItems: 'flex-start' }}>
        {stages.map((stage, idx) => {
          const color = KANBAN_COLORS[idx % KANBAN_COLORS.length]
          const stageLeads = leads.filter((l) => l.status === stage.id)
          const isOver = dragOverStage === stage.id

          return (
            <div
              key={stage.id}
              className="shrink-0 w-64 flex flex-col"
              onDragOver={(e) => onDragOver(e, stage.id)}
              onDrop={() => onDrop(stage.id)}
              onDragLeave={() => dragOverStage === stage.id && setDragOverStage(null)}
            >
              {/* Column header */}
              <div
                className="flex items-center justify-between px-3 py-2.5 mb-2"
                style={{ backgroundColor: 'var(--adm-surface)', border: `1px solid var(--adm-border)`, borderTop: `3px solid ${color}` }}
              >
                {editingStageId === stage.id ? (
                  <input
                    value={editLabel}
                    onChange={(e) => setEditLabel(e.target.value)}
                    onBlur={() => saveEditStage(stage.id)}
                    onKeyDown={(e) => { if (e.key === 'Enter') saveEditStage(stage.id); if (e.key === 'Escape') setEditingStageId(null) }}
                    className="flex-1 bg-transparent text-xs font-bold tracking-widest uppercase outline-none min-w-0"
                    style={{ color: 'var(--adm-text)' }}
                    autoFocus
                  />
                ) : (
                  <div className="flex items-center gap-1.5 flex-1 min-w-0">
                    <span className="text-[10px] font-black tracking-widest uppercase truncate" style={{ color }}>{stage.label}</span>
                    <span className="text-[10px] shrink-0" style={{ color: 'var(--adm-text-30)' }}>{stageLeads.length}</span>
                  </div>
                )}
                <div className="flex items-center gap-0.5 shrink-0 ml-1">
                  <button
                    onClick={() => { setEditingStageId(stage.id); setEditLabel(stage.label) }}
                    className="p-1 transition-colors hover:opacity-80"
                    style={{ color: 'var(--adm-text-30)' }}
                  ><Pencil size={10} /></button>
                  <button
                    onClick={() => deleteStage(stage.id)}
                    className="p-1 transition-colors hover:text-red-400"
                    style={{ color: 'var(--adm-text-30)' }}
                  ><Trash2 size={10} /></button>
                </div>
              </div>

              {/* Drop zone */}
              <div
                className="flex-1 space-y-2 p-1.5 transition-all"
                style={{
                  minHeight: 120,
                  backgroundColor: isOver ? 'rgba(200,241,53,0.04)' : 'transparent',
                  border: isOver ? '1px dashed #C8F135' : '1px dashed transparent',
                }}
              >
                {stageLeads.length === 0 && !isOver && (
                  <p className="text-center text-[10px] py-6" style={{ color: 'var(--adm-text-20)' }}>Vazio</p>
                )}
                {stageLeads.map((lead) => (
                  <div
                    key={lead.id}
                    draggable
                    onDragStart={() => setDragLeadId(lead.id)}
                    onDragEnd={() => { setDragLeadId(null); setDragOverStage(null) }}
                    className="p-3 cursor-grab active:cursor-grabbing select-none transition-opacity"
                    style={{
                      backgroundColor: 'var(--adm-surface)',
                      border: '1px solid var(--adm-border)',
                      opacity: dragLeadId === lead.id ? 0.35 : 1,
                    }}
                  >
                    <div className="space-y-1">
                      <div className="flex items-start justify-between gap-1.5">
                        <span className="font-bold text-xs leading-tight" style={{ color: 'var(--adm-text)' }}>{lead.name}</span>
                        <button onClick={() => deleteLead(lead.id)} className="shrink-0 mt-0.5 transition-colors hover:text-red-400" style={{ color: 'rgba(248,113,113,0.4)' }}>
                          <Trash2 size={10} />
                        </button>
                      </div>
                      <a href={`mailto:${lead.email}`} className="block text-[10px] truncate transition-colors hover:text-[var(--adm-active)]" style={{ color: 'var(--adm-text-40)' }}>{lead.email}</a>
                      {lead.phone && <p className="text-[10px]" style={{ color: 'var(--adm-text-30)' }}>{lead.phone}</p>}
                      {lead.company && <p className="text-[10px] truncate" style={{ color: 'var(--adm-text-30)' }}>{lead.company}</p>}
                      {lead.subject && <p className="text-[10px] font-medium truncate" style={{ color: 'var(--adm-text-50)' }}>{lead.subject}</p>}
                      {lead.message && <p className="text-[10px] line-clamp-2 italic" style={{ color: 'var(--adm-text-20)' }}>{lead.message}</p>}
                      <p className="text-[9px] pt-0.5" style={{ color: 'var(--adm-text-20)' }}>
                        {new Date(lead.created_at).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: '2-digit', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        })}

        {/* Add stage */}
        <div className="shrink-0 w-56">
          {addingStage ? (
            <div
              className="p-3 space-y-2"
              style={{ backgroundColor: 'var(--adm-surface)', border: '1px dashed var(--adm-border)' }}
            >
              <input
                value={newStageLabel}
                onChange={(e) => setNewStageLabel(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') addStage(); if (e.key === 'Escape') { setAddingStage(false); setNewStageLabel('') } }}
                placeholder="Nome da etapa..."
                className="w-full bg-transparent text-xs outline-none"
                style={{ color: 'var(--adm-text)' }}
                autoFocus
              />
              <div className="flex gap-2">
                <button onClick={addStage} className="flex-1 py-1 text-[10px] font-black tracking-widest bg-[#C8F135] text-[#04161F]">Adicionar</button>
                <button onClick={() => { setAddingStage(false); setNewStageLabel('') }} className="px-2 py-1 text-[10px] transition-colors" style={{ color: 'var(--adm-text-40)' }}>✕</button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setAddingStage(true)}
              className="w-full py-4 flex items-center justify-center gap-2 text-[10px] font-bold tracking-widest uppercase transition-colors hover:opacity-80"
              style={{ border: '1px dashed var(--adm-border)', color: 'var(--adm-text-30)' }}
            >
              <Plus size={11} />Nova etapa
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Política de Privacidade Editor ─────────────────────────────────────────────

function PoliticaEditor({ contentRows }: { contentRows: ContentRow[] }) {
  const row = contentRows.find((r) => r.key === 'politica_privacidade')
  const parsed = row ? (row.value as { updated_at?: string; body?: string }) : {}
  const [updated_at, setUpdatedAt] = useState(parsed.updated_at ?? '')
  const [body, setBody] = useState(parsed.body ?? '')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  async function handleSave() {
    setSaving(true); setSaved(false)
    await fetch('/api/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: 'politica_privacidade', value: { updated_at, body } }) })
    setSaving(false); setSaved(true); setTimeout(() => setSaved(false), 2500)
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div>
        <h1 className="text-lg font-black tracking-wide text-[var(--adm-text-80)]">Política de Privacidade</h1>
        <p className="text-[var(--adm-text-30)] text-xs mt-1">Edite o conteúdo exibido na página /politica-de-privacidade</p>
      </div>
      <div className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-6 space-y-5">
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold tracking-[0.2em] text-[var(--adm-text-50)] uppercase">Data da última atualização</label>
          <input value={updated_at} onChange={(e) => setUpdatedAt(e.target.value)} placeholder="Ex: 16 de março de 2026"
            className="w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-3 text-sm text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] focus:outline-none focus:border-[var(--adm-border-strong)] transition-colors" />
        </div>
        <div className="space-y-1.5">
          <label className="text-[10px] font-bold tracking-[0.2em] text-[var(--adm-text-50)] uppercase">Conteúdo da política</label>
          <p className="text-[var(--adm-text-30)] text-xs">Use <code className="text-dozze-lime">## Título da seção</code> para criar seções. Separe parágrafos com uma linha em branco. Use <code className="text-dozze-lime">• item</code> para listas.</p>
          <textarea value={body} onChange={(e) => setBody(e.target.value)} rows={28}
            className="w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-4 py-3 text-sm text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] focus:outline-none focus:border-[var(--adm-border-strong)] transition-colors resize-y font-mono" />
        </div>
        <div className="flex items-center gap-4 pt-2">
          <button onClick={handleSave} disabled={saving} className="inline-flex items-center gap-2 px-6 py-3 bg-dozze-lime text-dozze-dark text-xs font-black tracking-widest uppercase hover:bg-white transition-all disabled:opacity-50">
            {saving ? <><Loader2 size={14} className="animate-spin" />Salvando...</> : saved ? <><Check size={14} />Salvo!</> : <><Save size={14} />Salvar</>}
          </button>
          <a href="/politica-de-privacidade" target="_blank" rel="noopener noreferrer" className="text-[var(--adm-text-40)] text-xs hover:text-[var(--adm-text-60)] transition-colors tracking-widest">Ver página →</a>
        </div>
      </div>
    </div>
  )
}

// ── Users View ─────────────────────────────────────────────────────────────────

function UsersView({ initialUsers, currentUserEmail }: { initialUsers: AdminUser[]; currentUserEmail: string }) {
  const [users, setUsers] = useState(initialUsers)
  const [showForm, setShowForm] = useState(false)
  const [formEmail, setFormEmail] = useState('')
  const [formName, setFormName] = useState('')
  const [formRole, setFormRole] = useState('admin')
  const [generatedPassword, setGeneratedPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  async function loadUsers() {
    const res = await fetch('/api/admin/users')
    const data = await res.json()
    setUsers(data.users ?? [])
  }

  async function createUser() {
    if (!formEmail) return
    setLoading(true); setError('')
    const res = await fetch('/api/admin/users', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: formEmail, name: formName, role: formRole }),
    })
    const data = await res.json()
    setLoading(false)
    if (!res.ok) { setError(data.error || 'Erro ao criar usuário'); return }
    setGeneratedPassword(data.password)
    await loadUsers()
  }

  async function resetPassword(id: number) {
    if (!confirm('Gerar nova senha aleatória para este usuário?')) return
    const res = await fetch(`/api/admin/users/${id}`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ resetPassword: true }),
    })
    const data = await res.json()
    if (res.ok && data.password) { setGeneratedPassword(data.password); setShowForm(true) }
    await loadUsers()
  }

  async function deleteUser(id: number, userEmail: string) {
    if (userEmail === currentUserEmail) { alert('Você não pode excluir sua própria conta.'); return }
    if (!confirm(`Excluir usuário ${userEmail}?`)) return
    await fetch(`/api/admin/users/${id}`, { method: 'DELETE' })
    setUsers((prev) => prev.filter((u) => u.id !== id))
  }

  const inputCls = 'w-full bg-[var(--adm-input-bg)] border border-[var(--adm-border)] px-3 py-2 text-[var(--adm-text)] placeholder:text-[var(--adm-text-20)] text-sm focus:outline-none focus:border-[var(--adm-active)] transition-colors rounded-none'

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-black tracking-wide text-[var(--adm-text-80)]">Usuários do Painel</h1>
          <p className="text-[var(--adm-text-30)] text-xs mt-1">Gerencie os acessos ao painel administrativo.</p>
        </div>
        <button onClick={() => { setShowForm(true); setGeneratedPassword(''); setFormEmail(''); setFormName(''); setFormRole('admin'); setError('') }}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors">
          <Plus size={13} />Novo Usuário
        </button>
      </div>

      {showForm && !generatedPassword && (
        <div className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[var(--adm-text)] font-bold text-sm">Criar novo usuário</h3>
            <button onClick={() => setShowForm(false)} className="text-[var(--adm-text-30)] hover:text-[var(--adm-text-60)] transition-colors"><X size={14} /></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[var(--adm-text-40)] text-[10px] tracking-widest uppercase">E-mail *</label>
              <input value={formEmail} onChange={(e) => setFormEmail(e.target.value)} placeholder="usuario@dozze.com.br" className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="text-[var(--adm-text-40)] text-[10px] tracking-widest uppercase">Nome</label>
              <input value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="Nome completo" className={inputCls} />
            </div>
            <div className="space-y-1">
              <label className="text-[var(--adm-text-40)] text-[10px] tracking-widest uppercase">Perfil</label>
              <select value={formRole} onChange={(e) => setFormRole(e.target.value)} className={inputCls} style={{ background: 'var(--adm-input-bg)' }}>
                <option value="admin" style={{ background: 'var(--adm-bg)' }}>Admin</option>
                <option value="superadmin" style={{ background: 'var(--adm-bg)' }}>Super Admin</option>
              </select>
            </div>
          </div>
          {error && <p className="text-red-400 text-xs">{error}</p>}
          <button onClick={createUser} disabled={loading || !formEmail}
            className="flex items-center gap-2 px-5 py-2.5 bg-[#C8F135] text-[#04161F] font-black text-xs tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50">
            {loading ? <Loader2 size={13} className="animate-spin" /> : <Plus size={13} />}
            Criar usuário e gerar senha
          </button>
        </div>
      )}

      {generatedPassword && (
        <div className="bg-[#C8F135]/10 border border-[#C8F135]/30 p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Check size={14} className="text-[var(--adm-active)]" />
            <p className="text-[var(--adm-text)] font-bold text-sm">
              {showForm ? 'Usuário criado!' : 'Nova senha gerada!'}
            </p>
          </div>
          <p className="text-[var(--adm-text-60)] text-xs">Copie a senha abaixo. Ela não será exibida novamente.</p>
          <div className="flex items-center gap-3">
            <code className="flex-1 bg-[var(--adm-bg)] border border-[var(--adm-border)] px-4 py-3 text-[var(--adm-active)] font-mono text-sm tracking-wider select-all">
              {generatedPassword}
            </code>
            <button onClick={async () => { await navigator.clipboard.writeText(generatedPassword); setCopied(true); setTimeout(() => setCopied(false), 2000) }}
              className="px-4 py-3 bg-[#C8F135]/20 text-[var(--adm-active)] text-xs font-bold tracking-widest hover:bg-[#C8F135]/30 transition-colors whitespace-nowrap">
              {copied ? 'COPIADO!' : 'COPIAR'}
            </button>
          </div>
          <button onClick={() => { setGeneratedPassword(''); setShowForm(false) }} className="text-[var(--adm-text-40)] text-xs hover:text-[var(--adm-text-60)] transition-colors">
            Fechar ×
          </button>
        </div>
      )}

      {users.length === 0 ? (
        <p className="text-[var(--adm-text-30)] text-sm py-8 text-center">Nenhum usuário cadastrado.</p>
      ) : (
        <div className="space-y-2">
          {users.map((u) => (
            <div key={u.id} className="bg-[var(--adm-surface)] border border-[var(--adm-border)] p-4 flex items-center justify-between gap-4">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[var(--adm-text)] font-bold text-sm">{u.name || u.email}</span>
                  {u.name && <span className="text-[var(--adm-text-40)] text-xs">{u.email}</span>}
                  <span className={`px-2 py-0.5 text-[9px] font-bold tracking-widest rounded-full ${u.role === 'superadmin' ? 'bg-[#C8F135]/20 text-[var(--adm-active)]' : 'bg-[var(--adm-surface-hover)] text-[var(--adm-text-50)]'}`}>
                    {u.role === 'superadmin' ? 'SUPER ADMIN' : 'ADMIN'}
                  </span>
                  {u.must_change_password === 1 && (
                    <span className="px-2 py-0.5 text-[9px] font-bold tracking-widest rounded-full bg-yellow-500/20 text-yellow-400">TROCAR SENHA</span>
                  )}
                  {u.email === currentUserEmail && (
                    <span className="px-2 py-0.5 text-[9px] font-bold tracking-widest rounded-full bg-blue-500/20 text-blue-400">VOCÊ</span>
                  )}
                </div>
                <p className="text-[var(--adm-text-20)] text-[10px] mt-1">Criado em {new Date(u.created_at).toLocaleDateString('pt-BR')}</p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button onClick={() => resetPassword(u.id)} className="p-1.5 text-[var(--adm-text-30)] hover:text-[var(--adm-text-60)] transition-colors" title="Redefinir senha">
                  <RefreshCw size={12} />
                </button>
                <button onClick={() => deleteUser(u.id, u.email)} disabled={u.email === currentUserEmail}
                  className="p-1.5 text-red-400/50 hover:text-red-400 transition-colors disabled:opacity-20 disabled:cursor-not-allowed">
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

// ── Main Dashboard ─────────────────────────────────────────────────────────────

export function AdminDashboard({
  totalVisits, todayVisits, weekVisits, monthVisits,
  visitsByDay, topPages, avgDuration, topReferrers, deviceBreakdown, uniquePages,
  contentRows, userEmail, userRole,
  initialOpenings, initialApplications, initialUsers, initialLeads,
}: Props) {
  const [activePage, setActivePage] = useState<PageId>('analytics')
  const [theme, setTheme] = useState<'dark' | 'light'>('light')

  useEffect(() => {
    const saved = localStorage.getItem('dozze-admin-theme') as 'dark' | 'light' | null
    if (saved === 'light' || saved === 'dark') setTheme(saved)
  }, [])

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    localStorage.setItem('dozze-admin-theme', next)
  }

  const isDark = theme === 'dark'

  const [flatState, setFlatState] = useState<Record<string, Record<string, string>>>(() => {
    // Seed with defaultContent as base so fields are never blank
    const base: Record<string, Record<string, string>> = {}
    for (const [key, val] of Object.entries(defaultContent)) {
      if (typeof val === 'object' && val !== null && !Array.isArray(val)) {
        base[key] = val as Record<string, string>
      }
    }
    // Override with actual DB values
    for (const row of contentRows) {
      if (!Array.isArray(row.value)) {
        base[row.key] = { ...(base[row.key] ?? {}), ...(row.value as Record<string, string>) }
      }
    }
    return base
  })
  const [leadersState, setLeadersState] = useState<Leader[]>(() => {
    const row = contentRows.find((r) => r.key === 'sobre_leaders')
    return Array.isArray(row?.value) ? (row!.value as Leader[]) : []
  })
  const [eventsState, setEventsState] = useState<TrainingEvent[]>(() => {
    const row = contentRows.find((r) => r.key === 'academia_events')
    return Array.isArray(row?.value) ? (row!.value as TrainingEvent[]) : []
  })
  const [pilaresState, setPilaresState] = useState<ServicePilar[]>(() => {
    const row = contentRows.find((r) => r.key === 'servicos_pilares')
    return Array.isArray(row?.value) ? (row!.value as ServicePilar[]) : []
  })
  const [diffsState, setDiffsState] = useState<ServiceDiff[]>(() => {
    const row = contentRows.find((r) => r.key === 'servicos_diferenciais')
    return Array.isArray(row?.value) ? (row!.value as ServiceDiff[]) : []
  })
  const [methodologyStepsState, setMethodologyStepsState] = useState<AcademiaMethodologyStep[]>(() => {
    const row = contentRows.find((r) => r.key === 'academia_metodologia_steps')
    return Array.isArray(row?.value) ? (row!.value as AcademiaMethodologyStep[]) : []
  })
  const [programasState, setProgramasState] = useState<AcademiaProgram[]>(() => {
    const row = contentRows.find((r) => r.key === 'academia_programas_list')
    return Array.isArray(row?.value) ? (row!.value as AcademiaProgram[]) : []
  })
  const [recrutamentoStepsState, setRecrutamentoStepsState] = useState<RecrutamentoStep[]>(() => {
    const row = contentRows.find((r) => r.key === 'recrutamento_processo_steps')
    return Array.isArray(row?.value) ? (row!.value as RecrutamentoStep[]) : []
  })
  const [recrutamentoDiffsState, setRecrutamentoDiffsState] = useState<RecrutamentoDiff[]>(() => {
    const row = contentRows.find((r) => r.key === 'recrutamento_diferenciais_cards')
    return Array.isArray(row?.value) ? (row!.value as RecrutamentoDiff[]) : []
  })
  const [recrutamentoPositionsState, setRecrutamentoPositionsState] = useState<RecrutamentoPosition[]>(() => {
    const row = contentRows.find((r) => r.key === 'recrutamento_posicoes_list')
    return Array.isArray(row?.value) ? (row!.value as RecrutamentoPosition[]) : []
  })
  const [savingKey, setSavingKey] = useState<string | null>(null)
  const [savedKey, setSavedKey] = useState<string | null>(null)

  function updateFlat(sectionKey: string, field: string, value: string) {
    setFlatState((prev) => ({ ...prev, [sectionKey]: { ...(prev[sectionKey] ?? {}), [field]: value } }))
  }

  async function saveSection(sectionKey: string, value: unknown) {
    setSavingKey(sectionKey)
    try {
      await fetch('/api/content', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ key: sectionKey, value }) })
      setSavedKey(sectionKey); setTimeout(() => setSavedKey(null), 2000)
    } finally { setSavingKey(null) }
  }

  const formatDate = (d: string) => { const [, m, day] = d.split('-'); return `${day}/${m}` }
  const formatDuration = (secs: number) => {
    if (secs === 0) return '—'
    if (secs < 60) return `${secs}s`
    const m = Math.floor(secs / 60); const s = secs % 60
    return s > 0 ? `${m}m ${s}s` : `${m}m`
  }

  const kpis = [
    { label: 'Total de visitas', value: totalVisits.toLocaleString('pt-BR'), icon: Globe2, color: '#C8F135' },
    { label: 'Hoje', value: todayVisits.toLocaleString('pt-BR'), icon: Eye, color: '#34d399' },
    { label: 'Esta semana', value: weekVisits.toLocaleString('pt-BR'), icon: Calendar, color: '#60a5fa' },
    { label: 'Este mês', value: monthVisits.toLocaleString('pt-BR'), icon: TrendingUp, color: '#f472b6' },
    { label: 'Tempo médio de sessão', value: formatDuration(avgDuration), icon: Clock, color: '#fb923c' },
    { label: 'Páginas únicas', value: uniquePages.toLocaleString('pt-BR'), icon: Activity, color: '#a78bfa' },
  ]

  const currentSections: SectionDef[] = (activePage !== 'analytics' && activePage !== 'vagas' && activePage !== 'leads' && activePage !== 'politica' && activePage !== 'usuarios')
    ? (SECTIONS[activePage as Exclude<PageId, 'analytics' | 'vagas' | 'leads' | 'politica' | 'usuarios'>] ?? []) : []

  const chartTick = isDark ? 'rgba(255,255,255,0.25)' : 'rgba(4,22,31,0.4)'
  const chartGrid = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(4,22,31,0.06)'
  const tooltipStyle = { background: isDark ? '#04161F' : '#F4F6F3', border: `1px solid ${isDark ? 'rgba(255,255,255,0.12)' : 'rgba(4,22,31,0.12)'}`, borderRadius: 0, color: isDark ? 'white' : '#04161F', fontSize: 12 }

  return (
    <div className={`min-h-screen flex flex-col ${isDark ? 'admin-dark' : 'admin-light'}`} style={{ backgroundColor: 'var(--adm-bg)', color: 'var(--adm-text)' }}>
      {/* Header */}
      <header className="border-b px-5 py-3 flex items-center justify-between shrink-0" style={{ borderColor: 'var(--adm-border)', backgroundColor: 'var(--adm-bg)' }}>
        <Logo isDark={isDark} className="max-h-6" />
        <div className="flex items-center gap-3">
          <span className="text-xs hidden sm:block" style={{ color: 'var(--adm-text-40)' }}>{userEmail}</span>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-bold tracking-widest uppercase transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--adm-border)', color: 'var(--adm-text)', backgroundColor: 'var(--adm-surface)' }}
          >
            {isDark ? <Sun size={12} /> : <Moon size={12} />}
            {isDark ? 'Claro' : 'Escuro'}
          </button>
          <Link
            href="/admin/change-password"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md border text-xs font-bold tracking-widest uppercase transition-colors hover:opacity-80"
            style={{ borderColor: 'var(--adm-border)', color: 'var(--adm-text)', backgroundColor: 'var(--adm-surface)' }}
          >
            <Lock size={12} /> Senha
          </Link>
          <LogoutButton />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <nav className="w-48 border-r py-4 flex flex-col gap-0.5 shrink-0 overflow-y-auto" style={{ borderColor: 'var(--adm-border)', backgroundColor: 'var(--adm-sidebar)' }}>
          {PAGES.map(({ id, label, icon: Icon }) => (
            <div key={id}>
              {id === 'home' && (
                <>
                  <div className="mx-4 my-2 border-t" style={{ borderColor: 'var(--adm-border)' }} />
                  <p className="px-4 pt-1 pb-1 text-[10px] font-bold tracking-[0.2em] uppercase" style={{ color: 'var(--adm-text-20)' }}>Conteúdo</p>
                </>
              )}
              {id === 'global' && <div className="mx-4 my-2 border-t" style={{ borderColor: 'var(--adm-border)' }} />}
              <button
                onClick={() => setActivePage(id)}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left font-bold`}
                style={activePage === id ? { color: 'var(--adm-active)', backgroundColor: 'rgba(200,241,53,0.10)' } : { color: 'var(--adm-text-50)', fontWeight: 'normal' }}
                onMouseEnter={(e) => { if (activePage !== id) (e.currentTarget as HTMLElement).style.color = 'var(--adm-text-80)' }}
                onMouseLeave={(e) => { if (activePage !== id) (e.currentTarget as HTMLElement).style.color = 'var(--adm-text-50)' }}
              >
                <Icon size={14} />
                {label}
              </button>
            </div>
          ))}
        </nav>

        {/* Main content */}
        <main className="flex-1 overflow-y-auto p-6" style={{ backgroundColor: 'var(--adm-bg)' }}>

          {/* ── Analytics ── */}
          {activePage === 'analytics' && (
            <div className="space-y-6 max-w-6xl">
              <div>
                <h1 className="text-2xl font-black tracking-tight" style={{ color: 'var(--adm-text)' }}>Analytics</h1>
                <p className="text-[10px] mt-1 tracking-widest uppercase" style={{ color: 'var(--adm-text-30)' }}>Dados de acesso ao site</p>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                {kpis.map(({ label, value, icon: Icon, color }) => (
                  <div key={label} className="p-5 space-y-4" style={{ backgroundColor: 'var(--adm-surface)', border: '1px solid var(--adm-border)' }}>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] tracking-widest uppercase leading-tight" style={{ color: 'var(--adm-text-40)' }}>{label}</span>
                      <div className="w-8 h-8 flex items-center justify-center rounded-full shrink-0" style={{ backgroundColor: color + '18' }}>
                        <Icon size={14} style={{ color }} />
                      </div>
                    </div>
                    <p className="text-3xl font-black tracking-tight" style={{ color: isDark ? color : '#0f2d6e' }}>{value}</p>
                  </div>
                ))}
              </div>

              <div className="p-6" style={{ backgroundColor: 'var(--adm-surface)', border: '1px solid var(--adm-border)' }}>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--adm-text-60)' }}>Visitas por dia</h2>
                  <span className="text-[10px] tracking-widest" style={{ color: 'var(--adm-text-20)' }}>últimos 30 dias</span>
                </div>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={visitsByDay}>
                      <defs>
                        <linearGradient id="visitGradient" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#C8F135" stopOpacity={0.28} />
                          <stop offset="95%" stopColor="#C8F135" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke={chartGrid} />
                      <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fill: chartTick, fontSize: 10 }} axisLine={false} tickLine={false} interval={4} />
                      <YAxis tick={{ fill: chartTick, fontSize: 10 }} axisLine={false} tickLine={false} width={28} />
                      <Tooltip contentStyle={tooltipStyle} labelFormatter={(l) => formatDate(l as string)} formatter={(v: number) => [v.toLocaleString('pt-BR'), 'visitas']} />
                      <Area type="monotone" dataKey="visits" stroke="#C8F135" strokeWidth={2} fill="url(#visitGradient)" dot={false} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Top Páginas */}
                <div className="overflow-hidden" style={{ backgroundColor: 'var(--adm-surface)', border: '1px solid var(--adm-border)' }}>
                  <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                    <TrendingUp size={12} className="text-[var(--adm-active)]" />
                    <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--adm-text-60)' }}>Top Páginas</h2>
                  </div>
                  {topPages.length === 0 ? (
                    <p className="px-5 py-8 text-xs text-center" style={{ color: 'var(--adm-text-30)' }}>Sem dados ainda.</p>
                  ) : (
                    <div>
                      {topPages.slice(0, 8).map(({ path, count }, i) => (
                        <div key={path} className="flex items-center justify-between px-5 py-2.5" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-[10px] w-3.5 shrink-0 text-right" style={{ color: 'var(--adm-text-20)' }}>{i + 1}</span>
                            <span className="text-xs font-mono truncate" style={{ color: 'var(--adm-text-50)' }}>{path || '/'}</span>
                          </div>
                          <span className="text-[var(--adm-active)] font-black text-sm shrink-0 ml-2">{count.toLocaleString('pt-BR')}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Top Referrers */}
                <div className="overflow-hidden" style={{ backgroundColor: 'var(--adm-surface)', border: '1px solid var(--adm-border)' }}>
                  <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                    <Link2 size={12} className="text-[#60a5fa]" />
                    <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--adm-text-60)' }}>Origens de Tráfego</h2>
                  </div>
                  {topReferrers.length === 0 ? (
                    <p className="px-5 py-8 text-xs text-center" style={{ color: 'var(--adm-text-30)' }}>Sem dados ainda.</p>
                  ) : (
                    <div>
                      {topReferrers.map(({ referrer, count }) => {
                        const maxRef = topReferrers[0].count
                        const pct = Math.round((count / maxRef) * 100)
                        return (
                          <div key={referrer} className="px-5 py-3 space-y-1.5" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs truncate" style={{ color: 'var(--adm-text-60)' }}>{referrer}</span>
                              <span className="text-[#60a5fa] font-black text-sm shrink-0">{count.toLocaleString('pt-BR')}</span>
                            </div>
                            <div className="h-0.5 w-full overflow-hidden" style={{ backgroundColor: 'var(--adm-surface-hover)' }}>
                              <div className="h-full bg-[#60a5fa]/40" style={{ width: `${pct}%` }} />
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>

                {/* Dispositivos */}
                <div className="overflow-hidden" style={{ backgroundColor: 'var(--adm-surface)', border: '1px solid var(--adm-border)' }}>
                  <div className="px-5 py-4 flex items-center gap-2" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                    <Monitor size={12} className="text-[#a78bfa]" />
                    <h2 className="text-[10px] font-bold tracking-widest uppercase" style={{ color: 'var(--adm-text-60)' }}>Dispositivos</h2>
                  </div>
                  <div>
                    {deviceBreakdown.map(({ device, count }) => {
                      const total = deviceBreakdown.reduce((s, d) => s + d.count, 0)
                      const pct = total > 0 ? Math.round((count / total) * 100) : 0
                      const deviceColors: Record<string, string> = { Mobile: '#f472b6', Desktop: '#a78bfa', Tablet: '#34d399' }
                      const dc = deviceColors[device] ?? '#C8F135'
                      return (
                        <div key={device} className="px-5 py-4 space-y-2" style={{ borderBottom: '1px solid var(--adm-border)' }}>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: dc }} />
                              <span className="text-xs" style={{ color: 'var(--adm-text-60)' }}>{device}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="font-black text-sm" style={{ color: dc }}>{pct}%</span>
                              <span className="text-xs" style={{ color: 'var(--adm-text-20)' }}>{count.toLocaleString('pt-BR')}</span>
                            </div>
                          </div>
                          <div className="h-1 w-full overflow-hidden" style={{ backgroundColor: 'var(--adm-surface-hover)' }}>
                            <div className="h-full transition-all" style={{ width: `${pct}%`, backgroundColor: dc + '70' }} />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activePage === 'vagas' && <VagasView initialOpenings={initialOpenings} initialApplications={initialApplications} />}
          {activePage === 'leads' && <LeadsView initialLeads={initialLeads} />}
          {activePage === 'usuarios' && <UsersView initialUsers={initialUsers} currentUserEmail={userEmail} />}
          {activePage === 'politica' && <PoliticaEditor contentRows={contentRows} />}

          {activePage !== 'analytics' && activePage !== 'vagas' && activePage !== 'leads' && activePage !== 'politica' && activePage !== 'usuarios' && (
            <div className="space-y-6 max-w-3xl">
              <div>
                <h1 className="text-lg font-black tracking-wide" style={{ color: 'var(--adm-text-80)' }}>
                  {PAGES.find((p) => p.id === activePage)?.label}
                </h1>
                <p className="text-xs mt-1" style={{ color: 'var(--adm-text-30)' }}>As alterações entram em vigor no próximo carregamento de página.</p>
              </div>
              {currentSections.map((section) => (
                <SectionCard
                  key={section.key}
                  section={section}
                  flatValue={flatState[section.key] ?? {}}
                  leadersValue={section.isLeaders ? leadersState : []}
                  eventsValue={section.isEvents ? eventsState : []}
                  pilaresValue={section.isPilares ? pilaresState : []}
                  diffsValue={section.isDiffs ? diffsState : []}
                  methodologyStepsValue={section.isMethodologySteps ? methodologyStepsState : []}
                  programasValue={section.isProgramas ? programasState : []}
                  recrutamentoStepsValue={section.isRecrutamentoSteps ? recrutamentoStepsState : []}
                  recrutamentoDiffsValue={section.isRecrutamentoDiffs ? recrutamentoDiffsState : []}
                  recrutamentoPositionsValue={section.isRecrutamentoPositions ? recrutamentoPositionsState : []}
                  onFlatChange={(field, value) => updateFlat(section.key, field, value)}
                  onLeadersChange={setLeadersState}
                  onEventsChange={setEventsState}
                  onPilaresChange={setPilaresState}
                  onDiffsChange={setDiffsState}
                  onMethodologyStepsChange={setMethodologyStepsState}
                  onProgramasChange={setProgramasState}
                  onRecrutamentoStepsChange={setRecrutamentoStepsState}
                  onRecrutamentoDiffsChange={setRecrutamentoDiffsState}
                  onRecrutamentoPositionsChange={setRecrutamentoPositionsState}
                  onSave={() => saveSection(section.key,
                    section.isLeaders ? leadersState :
                    section.isEvents ? eventsState :
                    section.isPilares ? pilaresState :
                    section.isDiffs ? diffsState :
                    section.isMethodologySteps ? methodologyStepsState :
                    section.isProgramas ? programasState :
                    section.isRecrutamentoSteps ? recrutamentoStepsState :
                    section.isRecrutamentoDiffs ? recrutamentoDiffsState :
                    section.isRecrutamentoPositions ? recrutamentoPositionsState :
                    flatState[section.key])}
                  saving={savingKey === section.key}
                  saved={savedKey === section.key}
                  onNavigate={setActivePage}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
