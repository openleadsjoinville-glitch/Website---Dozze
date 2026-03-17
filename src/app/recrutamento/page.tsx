"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { motion } from "framer-motion";
import {
  Search,
  UserCheck,
  ShieldCheck,
  BarChart3,
  ArrowRight,
  MessageCircle,
  CheckCircle2,
  Target,
  Users,
  Zap,
  Clock,
  Award,
  TrendingUp,
  HeartHandshake,
  AlertTriangle,
  MapPin,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";
import { CurriculumModal } from "@/components/curriculum-modal";

// Icons for processo steps — order matches recrutamento_processo_steps
const STEP_ICONS = [
  <Search className="w-6 h-6" key="search" />,
  <Users className="w-6 h-6" key="users" />,
  <UserCheck className="w-6 h-6" key="check" />,
  <ShieldCheck className="w-6 h-6" key="shield" />,
];

// Icons for diferenciais cards — order matches recrutamento_diferenciais_cards
const DIFF_ICONS = [
  <Target className="w-6 h-6" key="target" />,
  <Zap className="w-6 h-6" key="zap" />,
  <BarChart3 className="w-6 h-6" key="bar" />,
  <ShieldCheck className="w-6 h-6" key="shield" />,
  <HeartHandshake className="w-6 h-6" key="heart" />,
  <Award className="w-6 h-6" key="award" />,
];

// Icons for pain points — order matches point1/2/3
const PAIN_ICONS = [
  <AlertTriangle className="w-5 h-5" key="alert" />,
  <Clock className="w-5 h-5" key="clock" />,
  <TrendingUp className="w-5 h-5" key="trend" />,
];

const AREA_COLORS: Record<string, string> = {
  "Liderança & Diretoria": "bg-purple-100 text-purple-700",
  "Operações Hoteleiras": "bg-blue-100 text-blue-700",
  "Alimentos & Bebidas": "bg-orange-100 text-orange-700",
  "Revenue & Comercial": "bg-green-100 text-green-700",
  "Governança & Qualidade": "bg-teal-100 text-teal-700",
  "RH & Cultura": "bg-pink-100 text-pink-700",
  "Manutenção & Engenharia": "bg-yellow-100 text-yellow-700",
  "Eventos & Lazer": "bg-indigo-100 text-indigo-700",
}

interface JobOpening {
  id: number; title: string; area: string; location: string; type: string; description: string; status: string
}

function SectionTitle({ title, className = "" }: { title: string; className?: string }) {
  const lines = title.split('\n')
  return (
    <span className={className}>
      {lines[0]}
      {lines[1] && <><br /><span className="text-dozze-lime italic font-thin">{lines[1]}</span></>}
    </span>
  )
}

function VagasCarrossel({ onCandidatar, intro }: { onCandidatar: (area: string) => void; intro: { badge: string; title: string; description: string } }) {
  const [vagas, setVagas] = useState<JobOpening[]>([])
  const [loaded, setLoaded] = useState(false)
  const [idx, setIdx] = useState(0)
  const PER_PAGE = 3
  const total = Math.max(1, Math.ceil(vagas.length / PER_PAGE))
  const visible = vagas.slice(idx * PER_PAGE, idx * PER_PAGE + PER_PAGE)

  useEffect(() => {
    fetch('/api/job-openings')
      .then(r => r.json())
      .then(data => {
        const active = (data.openings ?? []).filter((o: JobOpening) => o.status === 'active')
        setVagas(active)
        setLoaded(true)
      })
      .catch(() => setLoaded(true))
  }, [])

  // Hide entire section when there are no active openings (after data loads)
  if (loaded && vagas.length === 0) return null

  // Don't render until we know whether there are openings (avoids flash)
  if (!loaded) return null

  return (
    <section className="py-24 bg-dozze-dark relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
        style={{ backgroundImage: "radial-gradient(circle, #9dff00 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
      <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-dozze-lime animate-pulse" />
              <span className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{intro.badge}</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05]">
              <SectionTitle title={intro.title} />
            </h2>
            <p className="text-zinc-400 text-base font-light max-w-lg">{intro.description}</p>
          </div>
          {vagas.length > PER_PAGE && (
            <div className="flex items-center gap-3">
              <button onClick={() => setIdx(p => Math.max(0, p - 1))} disabled={idx === 0}
                className="p-3 border border-white/20 text-white hover:border-dozze-lime hover:text-dozze-lime transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                <ChevronLeft size={20} />
              </button>
              <span className="text-zinc-500 text-sm tabular-nums">{idx + 1} / {total}</span>
              <button onClick={() => setIdx(p => Math.min(total - 1, p + 1))} disabled={idx === total - 1}
                className="p-3 border border-white/20 text-white hover:border-dozze-lime hover:text-dozze-lime transition-all disabled:opacity-30 disabled:cursor-not-allowed">
                <ChevronRight size={20} />
              </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {visible.map((vaga, i) => (
            <motion.div key={`${idx}-${vaga.id}`}
              initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col justify-between gap-6 border border-white/10 bg-white/5 p-8 hover:border-dozze-lime/40 hover:bg-white/8 transition-all duration-300 group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <span className={`text-[10px] font-bold tracking-[0.15em] uppercase px-2.5 py-1 rounded-full ${AREA_COLORS[vaga.area] ?? 'bg-zinc-700 text-zinc-300'}`}>
                    {vaga.area}
                  </span>
                  <span className="text-[10px] font-bold tracking-widest text-white/40 border border-white/10 px-2 py-1">{vaga.type}</span>
                </div>
                <h3 className="text-xl font-black text-white tracking-tight group-hover:text-dozze-lime transition-colors">{vaga.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{vaga.description}</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-zinc-500 text-xs">
                  <MapPin size={13} />{vaga.location}
                </div>
                <button onClick={() => onCandidatar(vaga.area)}
                  className="inline-flex items-center gap-2 w-full justify-center px-5 py-3 bg-dozze-lime text-dozze-dark text-xs font-black tracking-widest hover:bg-white transition-all duration-300 group/btn">
                  CANDIDATAR-SE
                  <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {vagas.length > PER_PAGE && (
          <div className="flex justify-center gap-2 mt-10">
            {Array.from({ length: total }).map((_, i) => (
              <button key={i} onClick={() => setIdx(i)}
                className={`h-1 transition-all duration-300 ${i === idx ? 'w-8 bg-dozze-lime' : 'w-3 bg-white/20 hover:bg-white/40'}`} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default function RecrutamentoPage() {
  const {
    recrutamento_hero,
    recrutamento_problema,
    recrutamento_processo,
    recrutamento_processo_steps,
    recrutamento_diferenciais,
    recrutamento_diferenciais_cards,
    recrutamento_posicoes,
    recrutamento_posicoes_list,
    recrutamento_vagas_intro,
    recrutamento_banco_talentos,
    recrutamento_cta,
  } = useSiteContent();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalArea, setModalArea] = useState<string | undefined>(undefined);

  const painPoints = [
    { icon: PAIN_ICONS[0], title: recrutamento_problema.point1_title, description: recrutamento_problema.point1_desc },
    { icon: PAIN_ICONS[1], title: recrutamento_problema.point2_title, description: recrutamento_problema.point2_desc },
    { icon: PAIN_ICONS[2], title: recrutamento_problema.point3_title, description: recrutamento_problema.point3_desc },
  ]

  const areas = recrutamento_banco_talentos.areas_list
    ? recrutamento_banco_talentos.areas_list.split('\n').map(a => a.trim()).filter(Boolean)
    : []

  const cardItems = recrutamento_banco_talentos.card_items
    ? recrutamento_banco_talentos.card_items.split('\n').map(i => i.trim()).filter(Boolean)
    : []

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">

        {/* Hero Cover */}
        <section className="relative min-h-[80vh] flex items-center overflow-hidden bg-dozze-dark">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 -right-[10%] w-[600px] h-[600px] bg-dozze-lime rounded-full blur-[200px] opacity-[0.07]" />
            <div className="absolute bottom-0 -left-[10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[180px] opacity-10" />
          </div>
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
          />
          <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-36 pb-20">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="max-w-4xl space-y-8">
              <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
                {recrutamento_hero.badge}
              </div>
              <div className="w-20 h-[3px] bg-dozze-lime" />
              <h1 className="text-3xl md:text-5xl lg:text-6xl text-white font-black leading-[1.05] tracking-tight">
                {recrutamento_hero.title}
              </h1>
              <p className="text-lg md:text-2xl text-white max-w-2xl font-light leading-relaxed">
                {recrutamento_hero.subtitle}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href={recrutamento_hero.cta1_href}
                  {...(recrutamento_hero.cta1_href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-dozze-lime text-dozze-dark font-black text-sm tracking-widest hover:bg-white transition-all duration-300 hover:scale-105 active:scale-95 shadow-2xl shadow-dozze-lime/20">
                  <ArrowRight className="w-4 h-4" />
                  {recrutamento_hero.cta1_text}
                </a>
                <a href={recrutamento_hero.cta2_href}
                  className="inline-flex items-center justify-center gap-3 px-10 py-5 border border-white/30 text-white font-medium text-sm tracking-widest hover:bg-white/10 transition-all duration-300">
                  {recrutamento_hero.cta2_text}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
              <div className="flex flex-wrap gap-8 pt-8 border-t border-white/10">
                {[
                  { value: recrutamento_hero.stat1_value, label: recrutamento_hero.stat1_label },
                  { value: recrutamento_hero.stat2_value, label: recrutamento_hero.stat2_label },
                  { value: recrutamento_hero.stat3_value, label: recrutamento_hero.stat3_label },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p className="text-dozze-lime font-black text-2xl tracking-tight">{stat.value}</p>
                    <p className="text-white/70 text-xs tracking-widest mt-0.5">{stat.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* O Problema */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="text-center max-w-2xl mx-auto mb-16 space-y-4">
              <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{recrutamento_problema.badge}</p>
              <h2 className="text-3xl md:text-5xl font-black text-dozze-dark tracking-tight leading-[1.1]">
                {recrutamento_problema.title}
              </h2>
              <p className="text-zinc-500 text-lg font-light leading-relaxed">{recrutamento_problema.subtitle}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-zinc-200 border border-zinc-200 overflow-hidden">
              {painPoints.map((point, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="bg-white p-10 space-y-4 hover:bg-zinc-50 transition-colors duration-300">
                  <span className="text-dozze-lime">{point.icon}</span>
                  <h3 className="text-dozze-dark font-bold text-xl tracking-tight">{point.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed font-light">{point.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Processo */}
        <section id="processo" className="py-24 md:py-32 bg-dozze-dark relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 space-y-4">
              <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{recrutamento_processo.badge}</p>
              <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
                <SectionTitle title={recrutamento_processo.title} />
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5 border-y border-white/5 overflow-hidden">
              {recrutamento_processo_steps.map((step, i) => (
                <motion.div key={step.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="group p-10 bg-dozze-dark hover:bg-white/[0.03] transition-colors duration-500 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-dozze-lime/30 text-6xl font-bold tracking-tighter leading-none group-hover:text-dozze-lime transition-colors duration-500">{step.number}</span>
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-dozze-lime group-hover:text-dozze-dark group-hover:border-dozze-lime transition-all duration-500">
                      {STEP_ICONS[i % STEP_ICONS.length]}
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                    <p className="text-zinc-200 text-base leading-relaxed font-light">{step.description}</p>
                  </div>
                  <div className="pt-4 border-t border-white/5">
                    <p className="text-zinc-300 text-sm leading-relaxed font-light italic">{step.detail}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="py-24 md:py-32 bg-white">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-16 space-y-4">
              <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{recrutamento_diferenciais.badge}</p>
              <h2 className="text-3xl md:text-6xl font-black text-dozze-dark tracking-tight leading-[1.05]">
                <SectionTitle title={recrutamento_diferenciais.title} />
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recrutamento_diferenciais_cards.map((d, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="group p-8 border border-zinc-200 hover:border-dozze-lime/40 hover:bg-dozze-lime/[0.02] transition-all duration-300 space-y-4">
                  <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-dozze-lime/10 text-dozze-lime group-hover:bg-dozze-lime group-hover:text-dozze-dark transition-all duration-300">
                    {DIFF_ICONS[i % DIFF_ICONS.length]}
                  </span>
                  <h3 className="text-dozze-dark font-bold text-lg tracking-tight">{d.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed">{d.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Profissionais que Recrutamos */}
        <section className="py-24 bg-zinc-50">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
              <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                className="space-y-6 lg:sticky lg:top-28">
                <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{recrutamento_posicoes.badge}</p>
                <h2 className="text-3xl md:text-5xl font-black text-dozze-dark tracking-tight leading-[1.1]">
                  <SectionTitle title={recrutamento_posicoes.title} />
                </h2>
                <p className="text-zinc-500 text-lg font-light leading-relaxed">{recrutamento_posicoes.description}</p>
                <a href={recrutamento_posicoes.cta_href}
                  {...(recrutamento_posicoes.cta_href?.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="inline-flex items-center gap-3 text-dozze-dark font-bold text-sm tracking-widest hover:text-dozze-lime transition-colors group">
                  <span>{recrutamento_posicoes.cta_text}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="grid grid-cols-1 gap-2">
                {recrutamento_posicoes_list.map((pos, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                    className="flex items-center justify-between p-5 border border-zinc-200 hover:border-dozze-lime/30 hover:bg-white transition-all duration-200 group">
                    <div className="flex items-center gap-4">
                      <div className="w-2 h-2 rounded-full bg-dozze-lime shrink-0" />
                      <span className="text-dozze-dark font-medium">{pos.role}</span>
                    </div>
                    <span className="text-xs text-zinc-400 tracking-widest font-medium px-3 py-1 bg-zinc-100 group-hover:bg-dozze-lime/10 group-hover:text-dozze-dark transition-colors">
                      {pos.level}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </section>

        {/* Vagas Abertas */}
        <VagasCarrossel intro={recrutamento_vagas_intro} onCandidatar={(area) => { setModalArea(area); setModalOpen(true); }} />

        {/* Banco de Talentos */}
        <section id="banco-de-talentos" className="py-24 md:py-32 bg-white relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none opacity-[0.025]"
            style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
          <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="space-y-8">
                <div>
                  <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase mb-4">{recrutamento_banco_talentos.badge}</p>
                  <h2 className="text-4xl md:text-5xl font-black text-dozze-dark tracking-tight leading-[1.05]">
                    <SectionTitle title={recrutamento_banco_talentos.title} />
                  </h2>
                </div>
                <p className="text-zinc-500 text-lg font-light leading-relaxed">{recrutamento_banco_talentos.body1}</p>
                <p className="text-zinc-400 text-sm leading-relaxed">{recrutamento_banco_talentos.body2}</p>
                <div className="grid grid-cols-2 gap-2">
                  {areas.map((area) => (
                    <div key={area} className="flex items-center gap-2.5 text-sm text-zinc-600 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-dozze-lime shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }}>
                <div className="border border-zinc-200 p-10 space-y-8 relative overflow-hidden group hover:border-dozze-lime/30 transition-colors duration-500">
                  <div className="h-1 w-0 bg-dozze-lime group-hover:w-full transition-all duration-500 absolute top-0 left-0" />
                  <div className="space-y-3">
                    <div className="inline-block px-3 py-1 bg-dozze-lime/15 text-dozze-lime text-[10px] font-bold tracking-[0.2em] uppercase">
                      {recrutamento_banco_talentos.card_badge}
                    </div>
                    <h3 className="text-2xl font-black text-dozze-dark tracking-tight">{recrutamento_banco_talentos.card_title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed">{recrutamento_banco_talentos.card_body}</p>
                  </div>
                  <ul className="space-y-3">
                    {cardItems.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-zinc-600">
                        <CheckCircle2 className="w-4 h-4 text-dozze-lime mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <button type="button" onClick={() => setModalOpen(true)}
                    className="inline-flex items-center gap-3 w-full justify-center px-8 py-5 bg-dozze-dark text-white font-black text-sm tracking-widest hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group/btn">
                    <span>{recrutamento_banco_talentos.card_btn_text}</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-zinc-400 text-xs text-center">{recrutamento_banco_talentos.card_footer_note}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* CTA Final */}
        <section className="bg-dozze-dark py-24 md:py-40 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-dozze-lime/5 rounded-full blur-[120px]" />
          </div>
          <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <div className="max-w-4xl mx-auto">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-12">
                <div className="space-y-6">
                  <p className="text-dozze-lime text-xs tracking-[0.3em] font-bold uppercase">{recrutamento_cta.badge}</p>
                  <h2 className="text-4xl md:text-6xl lg:text-8xl font-black text-white tracking-tighter leading-[0.9]">
                    {recrutamento_cta.title_line1}<br />
                    <span className="text-dozze-lime italic font-thin">{recrutamento_cta.title_line2}</span><br />
                    {recrutamento_cta.title_line3}
                  </h2>
                  <p className="text-white/80 text-xl font-light max-w-2xl leading-relaxed">{recrutamento_cta.body}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href={recrutamento_cta.btn1_href} target="_blank" rel="noopener noreferrer"
                    className="px-12 py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest hover:bg-white transition-all duration-300 flex items-center gap-3 justify-center text-sm shadow-2xl shadow-dozze-lime/20 hover:scale-105 active:scale-95">
                    <MessageCircle size={18} />
                    {recrutamento_cta.btn1_text}
                  </a>
                  <a href={recrutamento_cta.btn2_href} target="_blank" rel="noopener noreferrer"
                    className="px-12 py-5 border border-white/30 text-white font-bold tracking-widest hover:bg-white/5 transition-all duration-300 flex items-center gap-3 justify-center text-sm">
                    {recrutamento_cta.btn2_text}
                  </a>
                </div>
                <div className="flex flex-wrap gap-10 pt-8 border-t border-white/10">
                  {[recrutamento_cta.trust1, recrutamento_cta.trust2, recrutamento_cta.trust3].filter(Boolean).map((item) => (
                    <div key={item} className="flex items-center gap-2 text-white/50 text-sm">
                      <span className="text-dozze-lime"><CheckCircle2 className="w-4 h-4" /></span>
                      {item}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
      <CurriculumModal open={modalOpen} defaultArea={modalArea} onClose={() => { setModalOpen(false); setModalArea(undefined); }} />
    </div>
  );
}
