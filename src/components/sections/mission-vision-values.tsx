"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronRight, Target, Eye, ShieldCheck } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

export function MissionVisionValues({ hideLink = false }: { hideLink?: boolean }) {
  const { sobre_missao_visao } = useSiteContent();
  const valores = sobre_missao_visao.valores_list
    ? sobre_missao_visao.valores_list.split('\n').map(v => v.trim()).filter(Boolean)
    : [];

  return (
    <section id="proposito" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:items-center">
            {/* Left Header */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="lg:w-1/3 space-y-6"
            >
              <div className="h-1 w-16 bg-dozze-lime" />
              <h2 className="text-5xl md:text-6xl font-black text-dozze-dark tracking-tighter leading-none whitespace-pre-line">
                {sobre_missao_visao.section_title}
              </h2>
              <p className="text-zinc-500 text-xl font-normal leading-relaxed">
                {sobre_missao_visao.description}
              </p>
                {!hideLink && (
                  <Link
                    href="/sobre-nos"
                    className="hidden md:inline-flex items-center gap-3 px-6 py-3 bg-dozze-dark text-white font-bold tracking-widest text-xs hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group rounded-none"
                  >
                    Saiba mais sobre a DOZZE
                    <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
            </motion.div>

            {/* Right Content - Pillars */}
            <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4">
              {/* Mission */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex flex-row md:flex-col md:justify-between md:aspect-square gap-5 md:gap-0 p-5 md:p-8 bg-zinc-50 group hover:bg-dozze-dark transition-all duration-500"
              >
                <div className="shrink-0 p-3 md:p-4 bg-white w-fit h-fit rounded-full shadow-sm group-hover:bg-dozze-lime transition-all">
                  <Target size={22} className="text-dozze-lime group-hover:text-dozze-dark" />
                </div>
                <div className="space-y-2 md:space-y-4">
                  <h3 className="font-bold text-dozze-dark text-sm tracking-[0.2em] group-hover:text-white">{sobre_missao_visao.missao_title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed group-hover:text-zinc-300">
                    {sobre_missao_visao.missao_text}
                  </p>
                </div>
              </motion.div>

              {/* Vision */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-row md:flex-col md:justify-between md:aspect-square gap-5 md:gap-0 p-5 md:p-8 bg-zinc-50 group hover:bg-dozze-dark transition-all duration-500"
              >
                <div className="shrink-0 p-3 md:p-4 bg-white w-fit h-fit rounded-full shadow-sm group-hover:bg-dozze-lime transition-all">
                  <Eye size={22} className="text-dozze-lime group-hover:text-dozze-dark" />
                </div>
                <div className="space-y-2 md:space-y-4">
                  <h3 className="font-bold text-dozze-dark text-sm tracking-[0.2em] group-hover:text-white">{sobre_missao_visao.visao_title}</h3>
                  <p className="text-zinc-600 text-sm leading-relaxed group-hover:text-zinc-300">
                    {sobre_missao_visao.visao_text}
                  </p>
                </div>
              </motion.div>

              {/* Values */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-row md:flex-col md:justify-between md:aspect-square gap-5 md:gap-0 p-5 md:p-8 bg-zinc-50 group hover:bg-dozze-dark transition-all duration-500"
              >
                <div className="shrink-0 p-3 md:p-4 bg-white w-fit h-fit rounded-full shadow-sm group-hover:bg-dozze-lime transition-all">
                  <ShieldCheck size={22} className="text-dozze-lime group-hover:text-dozze-dark" />
                </div>
                <div className="space-y-2 md:space-y-4">
                  <h3 className="font-bold text-dozze-dark text-sm tracking-[0.2em] group-hover:text-white">{sobre_missao_visao.valores_title}</h3>
                  <ul className="space-y-1">
                    {valores.map((v) => (
                      <li key={v} className="text-zinc-600 text-sm group-hover:text-zinc-300 flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-dozze-lime shrink-0" />
                        {v}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>

            {/* Mobile-only button at end */}
            {!hideLink && (
              <Link
                href="/sobre-nos"
                className="md:hidden mt-2 inline-flex items-center gap-3 px-6 py-3 bg-dozze-dark text-white font-bold tracking-widest text-xs hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300 group rounded-none w-full justify-center"
              >
                Saiba mais sobre a DOZZE
                <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
