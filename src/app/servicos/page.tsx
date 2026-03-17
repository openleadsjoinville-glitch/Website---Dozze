"use client";

import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { Services } from "@/components/sections/services";
import { Education } from "@/components/sections/education";
import { Recruitment } from "@/components/sections/recruitment";
import { Differentiators } from "@/components/sections/differentiators";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

export default function ServicesPage() {
  const { servicos_hero, servicos_cta } = useSiteContent();

  const heroTags = servicos_hero.hero_tags
    ? servicos_hero.hero_tags.split('\n').map(t => t.trim()).filter(Boolean)
    : [];

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">

        {/* Hero Cover */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-dozze-dark">
          <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-36 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-3xl space-y-8"
            >
              <div className="space-y-2">
                <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{servicos_hero.badge}</p>
                <p className="text-white/70 text-xs tracking-[0.2em] uppercase font-medium">{servicos_hero.tagline}</p>
              </div>
              <div className="w-20 h-[3px] bg-dozze-lime" />
              <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-black leading-[1.05] tracking-tight">
                {servicos_hero.title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl font-light leading-relaxed">
                {servicos_hero.subtitle}
              </p>
              {heroTags.length > 0 && (
                <div className="flex flex-wrap gap-4 pt-2">
                  {heroTags.map((tag) => (
                    <span key={tag} className="px-4 py-2 border border-white/20 text-white/60 text-xs tracking-widest font-medium">{tag}</span>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </section>

        <Services />
        <Education />
        <Recruitment />
        <Differentiators />

        {/* CTA */}
        <section className="bg-dozze-dark py-24 md:py-32 relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-dozze-lime/5 rounded-full blur-[120px]" />
          </div>
          <div className="container mx-auto px-4 md:px-12 relative z-10">
            <div className="max-w-4xl mx-auto text-center space-y-10">
              <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-6">
                <p className="text-dozze-lime text-xs tracking-[0.3em] font-bold uppercase">{servicos_cta.badge}</p>
                <h2 className="text-4xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter leading-[0.9]">
                  {servicos_cta.title}
                </h2>
                <p className="text-white/80 text-xl font-light max-w-2xl mx-auto leading-relaxed">{servicos_cta.description}</p>
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
                className="flex flex-wrap justify-center gap-8 py-6 border-y border-white/10">
                {[
                  { label: servicos_cta.trust1_label, sub: servicos_cta.trust1_sub },
                  { label: servicos_cta.trust2_label, sub: servicos_cta.trust2_sub },
                  { label: servicos_cta.trust3_label, sub: servicos_cta.trust3_sub },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <p className="text-dozze-lime font-black text-2xl tracking-tight">{item.label}</p>
                    <p className="text-white/70 text-xs tracking-widest mt-1">{item.sub}</p>
                  </div>
                ))}
              </motion.div>

              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href={servicos_cta.btn1_href} target="_blank" rel="noopener noreferrer"
                  className="px-12 py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest hover:bg-white transition-all duration-300 flex items-center gap-3 justify-center text-sm shadow-2xl shadow-dozze-lime/20 hover:scale-105 active:scale-95">
                  <MessageCircle size={18} />{servicos_cta.btn1_text}
                </a>
                <a href={servicos_cta.btn2_href} target="_blank" rel="noopener noreferrer"
                  className="px-12 py-5 border border-white/30 text-white font-bold tracking-widest hover:bg-white/5 transition-all duration-300 flex items-center gap-3 justify-center text-sm">
                  {servicos_cta.btn2_text}
                </a>
              </motion.div>
              <p className="text-white/20 text-xs tracking-widest">{servicos_cta.footer_note}</p>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
