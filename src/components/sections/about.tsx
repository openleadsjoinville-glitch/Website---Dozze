"use client";

import { motion } from "framer-motion";
import { useSiteContent } from "@/context/site-content-context";

export function About() {
  const { home_about } = useSiteContent();

  return (
    <section id="sobre" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
              {home_about.badge}
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-dozze-dark leading-[1.1]">
              {home_about.title}
            </h2>
            <p className="text-xl text-zinc-600 leading-relaxed font-thin border-l-2 border-dozze-lime pl-8 py-4">
              &quot;{home_about.quote}&quot;
            </p>
            <div className="space-y-6 text-zinc-600 font-normal leading-relaxed text-lg">
              <p>{home_about.body}</p>
            </div>

            <div className="pt-6 flex items-center gap-6">
              <div className="w-16 h-[2px] bg-dozze-lime shrink-0" />
              <div className="flex flex-col">
                <span className="text-dozze-dark font-bold text-xl tracking-widest">{home_about.founder_name}</span>
                <span className="text-zinc-500 text-sm font-normal">{home_about.founder_role}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] md:aspect-square rounded-2xl overflow-hidden shadow-2xl">
              <img
                src={home_about.image}
                alt="DOZZE Hospitalidade"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Essence Card */}
            <div className="absolute -bottom-10 -left-10 md:-left-20 bg-dozze-dark p-10 shadow-2xl max-w-sm border-b-8 border-dozze-lime">
              <h3 className="text-2xl font-bold text-white mb-4 tracking-tighter">{home_about.essence_title}</h3>
              <p className="text-white/80 text-lg leading-relaxed font-normal">
                {home_about.essence_text}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
