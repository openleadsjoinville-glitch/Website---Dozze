"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { GraduationCap, Users, Mic, BookOpen, MapPin, Monitor, Calendar, ArrowRight } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

const pillars = [
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: "Formação de Líderes",
    description: "Programas estruturados para desenvolver gestores capazes de conduzir equipes com propósito, técnica e resultado.",
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: "Conteúdo Aplicado",
    description: "Metodologias construídas a partir da vivência real da hospitalidade, com mais de 100 ferramentas práticas de gestão.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Cultura Organizacional",
    description: "Treinamentos que alinham equipes à identidade do negócio, reduzindo ruído, turnover e desgaste operacional.",
  },
  {
    icon: <Mic className="w-6 h-6" />,
    title: "Palestras & Workshops",
    description: "Encontros presenciais e online com especialistas para acelerar o desenvolvimento de lideranças na hospitalidade.",
  },
];

type Filter = "todos" | "online" | "presencial";

export function Education() {
  const [filter, setFilter] = useState<Filter>("todos");
  const { academia_events } = useSiteContent();

  const filtered = filter === "todos"
    ? academia_events.slice(0, 4)
    : academia_events.filter((e) => e.format === filter).slice(0, 4);

  return (
    <section id="educacao" className="py-24 md:py-40 bg-white relative overflow-hidden">
      {/* Subtle background texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "32px 32px" }}
      />

      <div className="container mx-auto px-4 md:px-12 relative z-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-6">
              EDUCAÇÃO CORPORATIVA
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-dozze-dark leading-[0.9]">
              EDUCAÇÃO <br />
              <span className="text-dozze-lime italic font-thin">CORPORATIVA</span><br />
              <span className="text-dozze-dark">& LIDERANÇA</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-zinc-500 text-xl leading-relaxed font-light">
              A Academia DOZZE transforma o modo como a hospitalidade desenvolve seus líderes. Unimos conhecimento técnico, vivência operacional e cultura para formar profissionais que geram resultado real.
            </p>
            <Link
              href="/academia"
              className="inline-flex items-center gap-3 text-dozze-dark font-bold text-sm tracking-widest hover:text-dozze-lime transition-colors group"
            >
              <span>SAIBA MAIS SOBRE A ACADEMIA</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

        {/* Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-zinc-100 border border-zinc-100 mb-24 overflow-hidden">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white p-8 space-y-4 group hover:bg-dozze-dark transition-colors duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-dozze-lime/10 flex items-center justify-center text-dozze-dark group-hover:bg-dozze-lime group-hover:text-dozze-dark transition-all duration-500">
                {pillar.icon}
              </div>
              <h3 className="text-lg font-bold text-dozze-dark tracking-tight group-hover:text-white transition-colors duration-500">
                {pillar.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed group-hover:text-zinc-300 transition-colors duration-500">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Events section */}
        <div className="space-y-10">
          {/* Section header + filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          >
            <div>
              <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-4">
                Próximos Eventos
              </div>
              <h3 className="text-3xl md:text-4xl font-bold tracking-tighter text-dozze-dark">
                Palestras & Workshops
              </h3>
            </div>

            {/* Filter buttons */}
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

          {/* Cards grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 min-h-[200px]">
            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? filtered.map((event, i) => (
                <motion.div
                  key={event.title}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: i * 0.07 }}
                  className="group relative border border-zinc-100 bg-white hover:border-dozze-lime/30 hover:shadow-lg transition-all duration-500 overflow-hidden"
                >
                  {/* Thumb */}
                  <div className="relative h-44 overflow-hidden bg-dozze-dark">
                    <img
                      src={event.thumb}
                      alt={event.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-dozze-dark/40" />
                    {/* Format tag over image */}
                    <span className={`absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold tracking-[0.15em] uppercase rounded-full ${
                      event.format === "online"
                        ? "bg-blue-600 text-white"
                        : "bg-dozze-lime text-dozze-dark"
                    }`}>
                      {event.format === "online" ? <Monitor className="w-3 h-3" /> : <MapPin className="w-3 h-3" />}
                      {event.format === "online" ? "Online" : "Presencial"}
                    </span>
                  </div>
                  <div className="h-1 w-0 bg-dozze-lime group-hover:w-full transition-all duration-500" />
                  <div className="p-8 space-y-5">
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-dozze-lime font-black text-lg leading-none tracking-tighter">
                        {event.date} {event.month}
                      </p>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-xl font-bold text-dozze-dark tracking-tight leading-tight">
                        {event.title}
                      </h4>
                      <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">
                        {event.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-4 pt-4 border-t border-zinc-50 text-xs text-zinc-400 font-medium flex-wrap">
                      <span className="flex items-center gap-1.5"><Mic className="w-3 h-3" />{event.speaker}</span>
                      <span className="flex items-center gap-1.5"><Calendar className="w-3 h-3" />{event.duration}</span>
                      <span className="flex items-center gap-1.5"><MapPin className="w-3 h-3" />{event.location}</span>
                    </div>
                    {event.cta_href && (
                      <a
                        href={event.cta_href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 w-full justify-center px-6 py-3 bg-dozze-dark text-white text-xs font-bold tracking-[0.15em] uppercase hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group/btn"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>INSCREVER-SE</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                      </a>
                    )}
                  </div>
                </motion.div>
              )) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="col-span-2 flex items-center justify-center py-16 text-zinc-400 text-sm font-medium tracking-widest"
                >
                  Nenhum evento encontrado para este filtro.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col items-center gap-4 pt-10 border-t border-zinc-100"
          >
            <p className="text-zinc-400 text-xs tracking-[0.2em] uppercase">Educação Corporativa & Liderança</p>
            <Link
              href="/academia"
              className="inline-flex items-center gap-3 px-12 py-5 bg-dozze-dark text-white font-black text-sm tracking-widest hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group shadow-lg shadow-dozze-dark/10"
            >
              <span>VER TODOS OS EVENTOS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
