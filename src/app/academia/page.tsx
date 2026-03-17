"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import type { TrainingEvent } from "@/lib/site-content";
import { buildWaLink } from "@/lib/site-content";
import {
  GraduationCap,
  Users,
  Mic,
  BookOpen,
  MapPin,
  Monitor,
  Calendar,
  ArrowRight,
  CheckCircle2,
  Zap,
  Target,
  BarChart3,
  ShieldCheck,
  Lightbulb,
  MessageCircle,
} from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

type Filter = "todos" | "online" | "presencial";

// Icons for differentials — order matches diff1..diff6 in site content
const DIFF_ICONS = [
  <Zap className="w-5 h-5" key="zap" />,
  <Target className="w-5 h-5" key="target" />,
  <BarChart3 className="w-5 h-5" key="bar" />,
  <ShieldCheck className="w-5 h-5" key="shield" />,
  <Lightbulb className="w-5 h-5" key="bulb" />,
  <CheckCircle2 className="w-5 h-5" key="check" />,
];

// Icons for program cards — order matches academia_programas_list
const PROGRAM_ICONS = [
  <GraduationCap className="w-7 h-7" key="grad" />,
  <Users className="w-7 h-7" key="users" />,
  <Mic className="w-7 h-7" key="mic" />,
  <BookOpen className="w-7 h-7" key="book" />,
];

function SectionTitle({ title }: { title: string }) {
  const lines = title.split('\n')
  return (
    <>
      {lines[0]}
      {lines[1] && <><br /><span className="text-dozze-lime italic font-thin">{lines[1]}</span></>}
    </>
  )
}

export default function AcademiaPage() {
  const [filter, setFilter] = useState<Filter>("todos");
  const {
    academia_hero,
    academia_sobre,
    academia_metodologia,
    academia_metodologia_steps,
    academia_programas,
    academia_programas_list,
    academia_eventos_intro,
    academia_cta,
    academia_events,
    whatsapp,
  } = useSiteContent();

  const filtered = filter === "todos"
    ? academia_events
    : academia_events.filter((e: TrainingEvent) => e.format === filter);

  const diffTexts = [
    academia_sobre.diff1, academia_sobre.diff2, academia_sobre.diff3,
    academia_sobre.diff4, academia_sobre.diff5, academia_sobre.diff6,
  ]

  return (
    <div className="flex min-h-screen flex-col bg-white font-sans">
      <Navbar />

      {/* HERO / CAPA */}
      <section className="relative bg-dozze-dark overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-[5%] -left-[15%] w-[600px] h-[600px] bg-dozze-lime rounded-full blur-[200px] opacity-10" />
          <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-900 rounded-full blur-[180px] opacity-15" />
        </div>
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />

        <div className="container mx-auto px-4 md:px-12 pt-48 pb-40 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-4xl"
          >
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-8"
            >
              {academia_hero.badge}
            </motion.div>

            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.05] mb-8">
              {academia_hero.title}
            </h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-white/80 text-xl md:text-2xl leading-relaxed font-light max-w-2xl mt-8"
            >
              {academia_hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-col sm:flex-row gap-4 mt-12"
            >
              <a
                href={academia_hero.cta_href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 bg-dozze-lime text-dozze-dark font-black text-sm tracking-widest hover:bg-white transition-all duration-300 group"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{academia_hero.cta_text}</span>
              </a>
              <a
                href="#eventos"
                className="inline-flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-bold text-sm tracking-widest hover:border-dozze-lime hover:text-dozze-lime transition-all duration-300 group"
              >
                <span>{academia_hero.cta2_text}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* SOBRE A ACADEMIA */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
                {academia_sobre.badge}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dozze-dark leading-tight">
                <SectionTitle title={academia_sobre.title} />
              </h2>
              <div className="space-y-5 text-zinc-900 text-lg leading-relaxed font-light">
                <p>{academia_sobre.body1}</p>
                <p>{academia_sobre.body2}</p>
                <p>{academia_sobre.body3}</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {diffTexts.map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 p-5 border border-zinc-100 bg-zinc-50 hover:border-dozze-lime/30 hover:bg-white transition-all duration-300"
                >
                  <span className="text-dozze-lime mt-0.5 shrink-0">{DIFF_ICONS[i]}</span>
                  <p className="text-zinc-600 text-sm font-medium leading-snug">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* METODOLOGIA */}
      <section className="py-24 md:py-32 bg-dozze-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
        />
        <div className="container mx-auto px-4 md:px-12 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-6">
              {academia_metodologia.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
              <SectionTitle title={academia_metodologia.title} />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border-y border-white/5 overflow-hidden">
            {academia_metodologia_steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group p-10 bg-dozze-dark hover:bg-white/[0.03] transition-colors duration-500 space-y-6"
              >
                <span className="text-dozze-lime/30 text-6xl font-bold tracking-tighter leading-none group-hover:text-dozze-lime transition-colors duration-500">
                  {step.number}
                </span>
                <h3 className="text-2xl font-bold text-white tracking-tight">{step.title}</h3>
                <p className="text-zinc-200 text-base leading-relaxed font-light">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROGRAMAS */}
      <section className="py-24 md:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-6">
              {academia_programas.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-dozze-dark leading-tight">
              <SectionTitle title={academia_programas.title} />
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {academia_programas_list.map((prog, i) => {
              const items = prog.items ? prog.items.split('\n').map(s => s.trim()).filter(Boolean) : []
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="group border border-zinc-100 p-10 hover:border-dozze-lime/30 hover:shadow-xl transition-all duration-500 relative overflow-hidden"
                >
                  <div className="h-1 w-0 bg-dozze-lime group-hover:w-full transition-all duration-500 absolute top-0 left-0" />
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-full bg-dozze-lime/10 flex items-center justify-center text-dozze-dark group-hover:bg-dozze-lime transition-all duration-500">
                      {PROGRAM_ICONS[i % PROGRAM_ICONS.length]}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-dozze-dark tracking-tight mb-3">{prog.title}</h3>
                      <p className="text-zinc-500 leading-relaxed">{prog.description}</p>
                    </div>
                    <ul className="space-y-2.5">
                      {items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-sm text-zinc-600">
                          <CheckCircle2 className="w-4 h-4 text-dozze-lime mt-0.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    <a
                      href={prog.saiba_mais_href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-bold tracking-widest text-dozze-dark hover:text-dozze-lime transition-colors group/link"
                    >
                      <span>SAIBA MAIS</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* EVENTOS */}
      <section id="eventos" className="py-24 md:py-32 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12"
          >
            <div>
              <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-4">
                {academia_eventos_intro.badge}
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-dozze-dark">
                {academia_eventos_intro.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              {(["todos", "presencial", "online"] as Filter[]).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-4 py-2 text-xs font-bold tracking-[0.15em] uppercase border transition-all duration-200 ${
                    filter === f
                      ? "bg-dozze-dark text-white border-dozze-dark"
                      : "bg-white text-zinc-400 border-zinc-200 hover:border-dozze-dark hover:text-dozze-dark"
                  }`}
                >
                  {f === "todos" ? "Todos" : f === "presencial" ? "Presencial" : "Online"}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 min-h-[200px]">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? filtered.map((event, i) => (
                <motion.div
                  key={event.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="group relative border border-zinc-200 bg-white hover:border-dozze-lime/40 hover:shadow-lg transition-all duration-500 overflow-hidden"
                >
                  <div className="relative h-44 overflow-hidden bg-dozze-dark">
                    <img
                      src={event.thumb}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-dozze-dark/40" />
                    <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase rounded-full ${
                      event.format === "online"
                        ? "bg-blue-600 text-white"
                        : "bg-dozze-lime text-dozze-dark"
                    }`}>
                      {event.format === "online" ? <Monitor className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                      {event.format === "online" ? "Online" : "Presencial"}
                    </span>
                    <div className="absolute bottom-3 left-4">
                      <p className="text-white font-black text-2xl leading-none tracking-tighter">{event.date}</p>
                      <p className="text-white/60 text-xs font-bold tracking-widest mt-0.5">{event.month} 2026</p>
                    </div>
                  </div>
                  <div className="h-1 w-0 bg-dozze-lime group-hover:w-full transition-all duration-500" />
                  <div className="p-8 space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <span className="inline-block text-[10px] font-bold tracking-[0.2em] text-zinc-400 uppercase">
                        {event.category}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-lg font-bold text-dozze-dark tracking-tight leading-tight">
                        {event.title}
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        {event.description}
                      </p>
                    </div>
                    <div className="flex flex-col gap-2 pt-4 border-t border-zinc-50 text-xs text-zinc-400 font-medium">
                      <span className="flex items-center gap-1.5"><Mic className="w-3 h-3" />{event.speaker}, {event.speakerRole}</span>
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{event.duration}</span>
                        <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{event.location}</span>
                      </div>
                    </div>
                    <a
                      href={event.cta_href || buildWaLink({ number: whatsapp.number })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 bg-dozze-dark text-white text-xs font-bold tracking-[0.15em] uppercase hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group/btn"
                    >
                      <span>INSCREVER-SE</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </motion.div>
              )) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-3 flex items-center justify-center py-20 text-zinc-400 text-sm font-medium tracking-widest"
                >
                  Nenhum evento encontrado para este filtro.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-24 md:py-32 bg-dozze-dark relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-dozze-lime rounded-full blur-[200px] opacity-5" />
        </div>
        <div className="container mx-auto px-4 md:px-12 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
              {academia_cta.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white leading-tight">
              {academia_cta.title}
            </h2>
            <p className="text-white/80 text-lg leading-relaxed font-light">
              {academia_cta.description}
            </p>
            <a
              href={academia_cta.btn_href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-dozze-lime text-dozze-dark font-black text-sm tracking-widest hover:bg-white transition-all duration-300 group"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{academia_cta.btn_text}</span>
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
