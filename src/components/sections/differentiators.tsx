"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/context/site-content-context";

export function Differentiators() {
  const { servicos_diferenciais_intro, servicos_diferenciais } = useSiteContent();

  return (
    <section id="diferenciais" className="py-24 md:py-32 bg-zinc-50 text-zinc-900 relative">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-32 space-y-8">
              <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
                {servicos_diferenciais_intro.badge}
              </div>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1]">
                {servicos_diferenciais_intro.title}
              </h2>
              <p className="text-zinc-500 text-lg leading-relaxed font-normal">
                {servicos_diferenciais_intro.description}
              </p>
              <div className="pt-8">
                <div className="bg-white shadow-sm border border-zinc-200 border-l-4 border-l-dozze-lime p-8">
                  <p className="text-zinc-700 italic font-normal text-xl">
                    &quot;{servicos_diferenciais_intro.quote}&quot;
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-24 pb-32">
            {servicos_diferenciais.map((diff, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
                style={{ top: `calc(100px + ${index * 32}px)`, zIndex: index + 1 }}
                className="sticky flex flex-col items-start space-y-6 p-10 bg-white border border-zinc-200 shadow-[0_-20px_50px_-12px_rgba(0,0,0,0.15)] transition-all duration-500 rounded-3xl group"
              >
                <div className="flex items-center gap-6 w-full">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <div className="h-[1px] w-8 bg-dozze-lime/30" />
                      <div className="text-dozze-lime font-mono text-sm font-bold tracking-widest">PASSO 0{index + 1}</div>
                    </div>
                    <h3 className="text-3xl font-bold tracking-tight text-zinc-900">{diff.title}</h3>
                  </div>
                </div>
                <p className="text-xl text-zinc-500 leading-relaxed font-normal max-w-2xl">{diff.description}</p>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-50/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
