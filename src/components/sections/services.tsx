"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import Link from "next/link";
import { useSiteContent } from "@/context/site-content-context";

export function Services() {
  const [expanded, setExpanded] = useState(false);
  const { servicos_intro, servicos_pilares } = useSiteContent();

  const services = servicos_pilares.map((p, i) => ({
    ...p,
    features: p.features ? p.features.split('\n').map(f => f.trim()).filter(Boolean) : [],
    number: String(i + 1).padStart(2, '0'),
  }));

  return (
    <section id="servicos" className="py-24 md:py-40 bg-dozze-dark relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-[10%] -left-[10%] w-[500px] h-[500px] bg-dozze-lime rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-[10%] -right-[10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[150px] mix-blend-screen" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-baseline justify-between mb-20 md:mb-32 gap-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-6"
            >
              {servicos_intro.badge}
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[0.85]"
            >
              {servicos_intro.title.split('\n').map((line, i, arr) =>
                i === 1 ? (
                  <span key={i} className="text-dozze-lime italic font-thin block mt-2">{line}</span>
                ) : (
                  <span key={i}>{line}{i < arr.length - 1 && i !== 0 ? <br /> : null}</span>
                )
              )}
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="max-w-md text-xl text-zinc-400 leading-relaxed font-thin italic lg:text-right"
          >
            {servicos_intro.description}
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-px bg-white/5 border-white/5 border-y overflow-hidden">
          {services.slice(0, 6).map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`group relative p-8 md:p-12 bg-dozze-dark hover:bg-white/[0.02] transition-colors duration-700 lg:col-span-2 md:col-span-1${index >= 3 && !expanded ? ' hidden md:block' : ''}`}
            >
              <div className="relative z-10 space-y-10">
                <div className="flex justify-between items-start">
                  <span className="text-dozze-lime/40 text-7xl font-bold tracking-tighter leading-none group-hover:text-dozze-lime transition-colors duration-700">{service.number}</span>
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-dozze-lime group-hover:text-dozze-dark group-hover:border-dozze-lime transition-all duration-500 transform group-hover:rotate-45">
                    <Plus className="w-5 h-5" />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="min-h-[4rem] flex flex-col justify-center gap-1">
                    <h3 className="text-3xl font-bold text-white tracking-tighter leading-tight text-balance group-hover:text-dozze-lime transition-colors duration-500">{service.title}</h3>
                    {service.subtitle && <span className="text-dozze-lime/60 text-xs tracking-[0.2em] uppercase font-medium">{service.subtitle}</span>}
                  </div>
                  <p className="text-zinc-100 text-base font-normal leading-relaxed">{service.description}</p>
                </div>
                <ul className="space-y-3 pt-6 border-t border-white/5">
                  {service.features.map((feature, fIndex) => (
                    <motion.li key={fIndex} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + fIndex * 0.05 }}
                      className="flex items-start gap-3 text-sm text-zinc-200 font-medium tracking-wide group-hover:text-white transition-colors duration-300">
                      <div className="w-1.5 h-1.5 bg-dozze-lime/30 rounded-full mt-1 group-hover:bg-dozze-lime transition-colors duration-300 shrink-0" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
                {service.footerText && (
                  <p className="text-dozze-lime text-sm font-normal italic pt-4 border-t border-white/5">{service.footerText}</p>
                )}
                <div className="absolute -inset-4 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none -z-10 rounded-2xl liquid-glass scale-95 group-hover:scale-100" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-center mt-0 border-b border-white/5">
          <Link href="/servicos" className="md:hidden group flex items-center gap-3 px-10 py-5 text-white/60 hover:text-dozze-lime text-sm tracking-[0.2em] font-medium uppercase transition-all duration-300">
            <span>Ver todos os serviços</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <button onClick={() => setExpanded((v) => !v)}
            className="hidden md:flex items-center gap-3 px-10 py-5 text-white/60 hover:text-dozze-lime text-sm tracking-[0.2em] font-medium uppercase transition-all duration-300 group">
            <span>{expanded ? 'Ver menos' : `Ver todos os ${services.length} pilares`}</span>
            <ChevronDown className={`w-4 h-4 transition-transform duration-500 ${expanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }} className="overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-px bg-white/5 border-white/5 border-b overflow-hidden">
                {services.slice(6).map((service, index) => (
                  <motion.div key={index} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}
                    className="group relative p-8 md:p-12 bg-dozze-dark hover:bg-white/[0.02] transition-colors duration-700 lg:col-span-2 md:col-span-1">
                    <div className="relative z-10 space-y-10">
                      <div className="flex justify-between items-start">
                        <span className="text-dozze-lime/40 text-7xl font-bold tracking-tighter leading-none group-hover:text-dozze-lime transition-colors duration-700">{service.number}</span>
                        <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white group-hover:bg-dozze-lime group-hover:text-dozze-dark group-hover:border-dozze-lime transition-all duration-500 transform group-hover:rotate-45">
                          <Plus className="w-5 h-5" />
                        </div>
                      </div>
                      <div className="space-y-6">
                        <div className="min-h-[4rem] flex flex-col justify-center gap-1">
                          <h3 className="text-3xl font-bold text-white tracking-tighter leading-tight text-balance group-hover:text-dozze-lime transition-colors duration-500">{service.title}</h3>
                          {service.subtitle && <span className="text-dozze-lime/60 text-xs tracking-[0.2em] uppercase font-medium">{service.subtitle}</span>}
                        </div>
                        <p className="text-zinc-100 text-base font-normal leading-relaxed">{service.description}</p>
                      </div>
                      <ul className="space-y-3 pt-6 border-t border-white/5">
                        {service.features.map((feature, fIndex) => (
                          <motion.li key={fIndex} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + fIndex * 0.05 }}
                            className="flex items-start gap-3 text-sm text-zinc-200 font-medium tracking-wide group-hover:text-white transition-colors duration-300">
                            <div className="w-1.5 h-1.5 bg-dozze-lime/30 rounded-full mt-1 group-hover:bg-dozze-lime transition-colors duration-300 shrink-0" />
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                      {service.footerText && <p className="text-dozze-lime text-sm font-normal italic pt-4 border-t border-white/5">{service.footerText}</p>}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
