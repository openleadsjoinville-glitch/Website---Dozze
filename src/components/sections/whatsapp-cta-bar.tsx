"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";
import { buildWaLink } from "@/lib/site-content";

export function WhatsAppCtaBar() {
  const content = useSiteContent();
  const waLink = buildWaLink(content.whatsapp);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;

    const handleScroll = () => {
      const currentY = window.scrollY;
      const scrollingUp = currentY < lastY;
      const pastThreshold = currentY > 300;

      setVisible(scrollingUp && pastThreshold);
      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-dozze-dark border-t border-white/10 px-5 py-4 flex items-center gap-4 shadow-2xl"
        >
          <div className="flex-1 min-w-0">
            <p className="text-white text-xs font-bold tracking-wide leading-tight">Fale com nossa equipe</p>
            <p className="text-white/70 text-[10px] tracking-widest mt-0.5">Resposta em até 24h · Sem compromisso</p>
          </div>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 flex items-center gap-2 px-5 py-3 bg-dozze-lime text-dozze-dark font-black text-xs tracking-widest hover:bg-white transition-colors duration-200"
          >
            <MessageCircle size={14} />
            WhatsApp
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
