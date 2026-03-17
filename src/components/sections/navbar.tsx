"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { motion, AnimatePresence } from "framer-motion";
import { useSiteContent } from "@/context/site-content-context";
import { buildWaLink } from "@/lib/site-content";

export function Navbar() {
  const content = useSiteContent();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isDarkPage = pathname === "/contato";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Quem Somos", href: "/sobre-nos" },
    { label: "Soluções", href: "/servicos" },
    { label: "Educação Corporativa", href: "/academia" },
    { label: "Executive Hunting", href: "/recrutamento" },
    { label: "Contato", href: "/contato" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 z-50 w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 py-3 shadow-md backdrop-blur-sm"
            : isDarkPage
            ? "bg-dozze-dark py-5 border-b border-white/10"
            : "bg-dozze-dark/60 py-5 backdrop-blur-md border-b border-white/5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Logo className="scale-75 origin-left" isDark={!isScrolled} />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-normal tracking-wide transition-colors hover:text-dozze-lime ${
                  isScrolled ? "text-dozze-dark" : "text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden relative z-[10001] flex flex-col justify-center items-center w-10 h-10 gap-[6px]"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-label="Menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 9 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`block w-6 h-[2px] rounded-full origin-center ${isMobileMenuOpen ? "bg-white" : isScrolled ? "bg-dozze-dark" : "bg-white"}`}
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.2 }}
              className={`block w-4 h-[2px] rounded-full self-start ${isMobileMenuOpen ? "bg-white" : isScrolled ? "bg-dozze-dark" : "bg-white"}`}
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -9 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className={`block w-6 h-[2px] rounded-full origin-center ${isMobileMenuOpen ? "bg-white" : isScrolled ? "bg-dozze-dark" : "bg-white"}`}
            />
          </button>
        </div>
      </nav>

      {/* Fullscreen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            key="fullscreen-menu"
            initial={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 3rem) 3rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 3rem) 3rem)" }}
            transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
            className="md:hidden fixed inset-0 z-[10000] flex flex-col"
            style={{ backgroundColor: "#04161F" }}
          >
            {/* Decorative lime bar top */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              exit={{ scaleX: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: "easeInOut" }}
              className="absolute top-0 left-0 right-0 h-[3px] origin-left"
              style={{ backgroundColor: "#C8F135" }}
            />

            {/* Top row: logo + close button */}
            <div className="flex items-center justify-between px-6 pt-6 pb-4">
              <Link href="/" onClick={() => setIsMobileMenuOpen(false)}>
                <Logo className="scale-75 origin-left" isDark={true} />
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Fechar menu"
                className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white/70 hover:text-white hover:border-white/50 transition-colors duration-200"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M2 2L14 14M14 2L2 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 flex flex-col justify-center px-8 gap-0">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.label}
                  initial={{ opacity: 0, x: -32 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.35, delay: 0.18 + index * 0.07, ease: "easeOut" }}
                  className="border-b border-white/10 last:border-0"
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="group flex items-baseline justify-between py-5"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-mono text-dozze-lime/60 tracking-widest tabular-nums select-none">
                        0{index + 1}
                      </span>
                      <span className="text-white text-3xl font-black tracking-tight group-hover:text-dozze-lime transition-colors duration-200 leading-none">
                        {link.label}
                      </span>
                    </div>
                    <motion.svg
                      width="18" height="18" viewBox="0 0 18 18" fill="none"
                      className="text-white/20 group-hover:text-dozze-lime transition-colors duration-200 shrink-0"
                      initial={{ x: 0, y: 0 }}
                      whileHover={{ x: 3, y: -3 }}
                    >
                      <path d="M3 15L15 3M15 3H6M15 3V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </motion.svg>
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.35, delay: 0.55 }}
              className="px-8 pb-12 pt-6"
            >
              <a
                href={buildWaLink(content.whatsapp, 'Olá! Vim pelo site da DOZZE e gostaria de saber mais.')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-3 w-full py-4 font-black tracking-widest text-sm transition-colors duration-300 rounded-2xl"
                style={{ backgroundColor: "#C8F135", color: "#04161F" }}
              >
                <MessageCircle size={16} />
                Falar com um especialista
              </a>
              <p className="text-center text-white/20 text-xs mt-4 tracking-wide">DOZZE © 2025</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
