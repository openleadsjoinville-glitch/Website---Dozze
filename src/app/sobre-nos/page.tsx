"use client";

import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { About } from "@/components/sections/about";
import { MissionVisionValues } from "@/components/sections/mission-vision-values";
import { Leadership } from "@/components/sections/leadership";
import { Location } from "@/components/sections/location";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

export default function AboutPage() {
  const { sobre_hero, sobre_cta } = useSiteContent();

  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1">

        {/* Hero Cover */}
        <section className="relative min-h-[70vh] flex items-center overflow-hidden bg-dozze-dark">
          <div className="absolute inset-0 z-0 bg-dozze-dark" />
          <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-32 pb-20">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="max-w-3xl space-y-8"
            >
              <div className="space-y-2">
                <p className="text-dozze-lime text-xs tracking-[0.25em] font-bold uppercase">{sobre_hero.badge}</p>
                <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-medium">{sobre_hero.tagline}</p>
              </div>
              <div className="w-20 h-[3px] bg-dozze-lime" />
              <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-black leading-[1.05] tracking-tight">
                {sobre_hero.title}
              </h1>
              <p className="text-lg md:text-xl text-white/80 max-w-2xl font-light leading-relaxed">
                {sobre_hero.subtitle}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Nossa História (About) */}
        <About />

        {/* Missão, Visão e Valores */}
        <MissionVisionValues hideLink />

        {/* Liderança */}
        <Leadership />

        {/* Localização */}
        <Location />

        {/* Contact CTA */}
        <section className="container mx-auto px-4 md:px-12 py-12">
          <div className="bg-dozze-dark p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-dozze-lime/5 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                {sobre_cta.title}
              </h2>
              <a
                href={sobre_cta.button_href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-12 py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest hover:bg-white transition-all duration-500 inline-flex items-center gap-4"
              >
                {sobre_cta.button_text} <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
