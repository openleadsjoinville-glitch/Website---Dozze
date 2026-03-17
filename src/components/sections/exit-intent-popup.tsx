"use client";

import { useEffect, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, MessageCircle } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { useSiteContent } from "@/context/site-content-context";
import { buildWaLink } from "@/lib/site-content";

type PageConfig = {
  headline: string;
  subline: string;
  cta: string;
  href: string;
  external?: boolean;
};

const STORAGE_KEY = "dozze_exit_popup_shown";

export function ExitIntentPopup() {
  const content = useSiteContent();
  const WA_LINK = buildWaLink(content.whatsapp);

  const PAGE_CONFIGS: Record<string, PageConfig> = {
    "/": {
      headline: "Antes de ir...",
      subline:
        "Que tal uma conversa estratégica sem compromisso? Nossos especialistas estão prontos para entender o seu negócio.",
      cta: "Falar com um especialista",
      href: WA_LINK,
      external: true,
    },
    "/servicos": {
      headline: "Seu negócio tem potencial para mais.",
      subline:
        "Descubra como a administração hoteleira estratégica pode transformar a performance e a rentabilidade da sua operação.",
      cta: "Solicitar diagnóstico gratuito",
      href: WA_LINK,
      external: true,
    },
    "/recrutamento": {
      headline: "O talento certo muda tudo.",
      subline:
        "Encontre lideranças que elevam o padrão da sua operação. Seleção estratégica para hospitalidade de alto nível.",
      cta: "Iniciar processo de seleção",
      href: WA_LINK,
      external: true,
    },
    "/academia": {
      headline: "Transforme sua equipe em diferencial.",
      subline:
        "Programas educacionais desenhados exclusivamente para hospitalidade. Capacite quem faz a diferença no seu negócio.",
      cta: "Conhecer a Academia DOZZE",
      href: "/academia",
      external: false,
    },
    "/sobre-nos": {
      headline: "Converse com nossos especialistas.",
      subline:
        "Descubra como elevar o padrão de gestão e performance do seu negócio. Estamos prontos para ouvir você.",
      cta: "Entrar em contato",
      href: "/contato",
      external: false,
    },
  };
  const [isVisible, setIsVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);
  const pathname = usePathname();

  // Don't show on contact page
  const config = PAGE_CONFIGS[pathname] ?? PAGE_CONFIGS["/"];
  const skip = pathname === "/contato";

  const close = useCallback(() => setIsVisible(false), []);

  useEffect(() => {
    if (skip) return;
    if (sessionStorage.getItem(STORAGE_KEY)) return;

    let readyTimeout: ReturnType<typeof setTimeout>;

    // Only arm the trigger after 8 seconds on page
    readyTimeout = setTimeout(() => {
      setHasTriggered(false); // armed
    }, 8000);

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasTriggered) {
        setHasTriggered(true);
        setIsVisible(true);
        sessionStorage.setItem(STORAGE_KEY, "1");
      }
    };

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      clearTimeout(readyTimeout);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [pathname, skip, hasTriggered]);

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[9000] bg-black/70 backdrop-blur-sm"
            onClick={close}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-[9001] flex items-center justify-center p-4"
            style={{ pointerEvents: "none" }}
          >
            <div
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl shadow-2xl shadow-black/50"
              style={{ pointerEvents: "auto" }}
            >
              {/* Close button */}
              <button
                onClick={close}
                className="absolute top-5 right-5 z-10 flex items-center justify-center w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
                aria-label="Fechar"
              >
                <X size={16} />
              </button>

              <div className="flex flex-col md:flex-row min-h-[420px]">
                {/* Left — image */}
                <div className="relative hidden md:block md:w-2/5 shrink-0 overflow-hidden">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: 'url("/hero-bg.webp")' }}
                  />
                  {/* Tint overlays */}
                  <div
                    className="absolute inset-0"
                    style={{
                      background: "rgba(200,241,53,0.15)",
                      mixBlendMode: "multiply",
                    }}
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, rgba(4,22,31,0.3) 0%, rgba(4,22,31,0.65) 100%)",
                    }}
                  />
                  {/* Lime bar accent */}
                  <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-dozze-lime" />
                  {/* Logo overlay */}
                  <div className="absolute bottom-8 left-8">
                    <Logo isDark className="scale-75 origin-left opacity-90" />
                  </div>
                </div>

                {/* Right — content */}
                <div className="flex-1 bg-dozze-dark flex flex-col justify-between p-10 md:p-12">
                  {/* Tag */}
                  <div className="flex items-center gap-2 mb-8">
                    <span className="w-2 h-2 rounded-full bg-dozze-lime shadow-[0_0_10px_rgba(200,241,53,0.8)]" />
                    <span className="text-dozze-lime text-xs font-bold tracking-[0.3em] uppercase">
                      Um momento
                    </span>
                  </div>

                  <div className="space-y-5 flex-1">
                    <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight">
                      {config.headline}
                    </h2>
                    <p className="text-white/70 text-base leading-relaxed font-light">
                      {config.subline}
                    </p>
                  </div>

                  <div className="mt-10 space-y-4">
                    {config.external ? (
                      <a
                        href={config.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={close}
                        className="group flex items-center justify-center gap-3 w-full py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest text-sm hover:bg-white transition-colors duration-300"
                      >
                        <MessageCircle size={16} />
                        {config.cta}
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform duration-200"
                        />
                      </a>
                    ) : (
                      <Link
                        href={config.href}
                        onClick={close}
                        className="group flex items-center justify-center gap-3 w-full py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest text-sm hover:bg-white transition-colors duration-300"
                      >
                        {config.cta}
                        <ArrowRight
                          size={16}
                          className="group-hover:translate-x-1 transition-transform duration-200"
                        />
                      </Link>
                    )}

                    <button
                      onClick={close}
                      className="w-full py-3 text-white/40 text-xs tracking-widest hover:text-white/70 transition-colors duration-200"
                    >
                      Não, obrigado
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
