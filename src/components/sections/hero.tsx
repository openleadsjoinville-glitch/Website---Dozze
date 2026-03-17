"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useSiteContent } from "@/context/site-content-context";

const TYPE_SPEED = 70;
const DELETE_SPEED = 40;
const PAUSE_AFTER_TYPE = 1800;
const PAUSE_AFTER_DELETE = 300;

function RotatingWord({ words }: { words: string[] }) {
  const [displayed, setDisplayed] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];

    if (!isDeleting && displayed === current) {
      const timeout = setTimeout(() => setIsDeleting(true), PAUSE_AFTER_TYPE);
      return () => clearTimeout(timeout);
    }

    if (isDeleting && displayed === "") {
      const timeout = setTimeout(() => {
        setIsDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }, PAUSE_AFTER_DELETE);
      return () => clearTimeout(timeout);
    }

    const timeout = setTimeout(() => {
      setDisplayed(isDeleting ? current.slice(0, displayed.length - 1) : current.slice(0, displayed.length + 1));
    }, isDeleting ? DELETE_SPEED : TYPE_SPEED);

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, wordIndex, words]);

  return (
    <span className="inline-block relative" style={{ minWidth: "14ch" }}>
      <span className="text-dozze-lime italic font-bold">
        {displayed}
        <span className="animate-pulse">|</span>
      </span>
    </span>
  );
}

const FALLBACK_WORDS = ["hospitalidade.", "Hotelaria.", "Gastronomia.", "Eventos."];

export function Hero() {
  const { home_hero } = useSiteContent();
  const rotatingWords = home_hero.rotating_words
    ? home_hero.rotating_words.split('\n').map(w => w.trim()).filter(Boolean)
    : FALLBACK_WORDS;

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-dozze-dark">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <motion.img
          src="/hero-bg.webp"
          alt=""
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="absolute h-full w-auto"
          style={{ right: '-5%', top: '8%' }}
        />
      </div>
      {/* Dozze-dark gradient — covers left side strongly */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: 'linear-gradient(to right, rgba(4, 22, 31, 1) 0%, rgba(4, 22, 31, 1) 35%, rgba(4, 22, 31, 0.85) 50%, rgba(4, 22, 31, 0.35) 70%, rgba(4, 22, 31, 0.0) 100%)',
        }}
      />

      <div className="container relative z-10 mx-auto px-6 md:px-12 lg:px-24 pt-36">
        <div className="max-w-4xl space-y-12">
          <div className="space-y-10 relative">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="space-y-10"
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-black leading-[1.1] tracking-tight max-w-3xl">
                {home_hero.title} <RotatingWord words={rotatingWords} />
              </h1>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
              className="flex flex-wrap gap-6 pt-6"
            >
              <a
                href={home_hero.cta1_href}
                className="px-10 py-5 bg-dozze-lime text-dozze-dark font-bold text-sm tracking-widest transition-all hover:bg-white hover:scale-105 active:scale-95 shadow-2xl shadow-dozze-lime/20"
              >
                {home_hero.cta1_text}
              </a>
              <a
                href={home_hero.cta2_href}
                target="_blank"
                rel="noopener noreferrer"
                className="px-10 py-5 border border-white/40 text-white font-medium text-sm tracking-widest transition-all hover:bg-white/10 backdrop-blur-sm"
              >
                {home_hero.cta2_text}
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2 }}
              className="flex flex-nowrap gap-2 md:gap-6 pt-4 pb-16 border-t border-white/10"
            >
              {[
                { label: "Administração", href: "#servicos" },
                { label: "Educação", href: "#educacao" },
                { label: "Seleção", href: "#recrutamento" },
              ].map((pillar) => (
                <a
                  key={pillar.label}
                  href={pillar.href}
                  className="flex items-center gap-2 md:gap-3 px-3 py-2 md:px-6 md:py-3 bg-white/10 border border-white/20 rounded-full backdrop-blur-sm hover:bg-white/20 hover:border-dozze-lime/50 transition-colors duration-200 cursor-pointer"
                >
                  <span className="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-dozze-lime shadow-[0_0_12px_rgba(157,255,0,0.7)] shrink-0" />
                  <span className="text-white font-bold text-sm md:text-base tracking-wide whitespace-nowrap">{pillar.label}</span>
                </a>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent" />
      </motion.div>
    </section>
  );
}
