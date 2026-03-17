"use client";

import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { useSiteContent } from "@/context/site-content-context";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

function renderBody(body: string) {
  const blocks = body.split(/\n\n+/);
  return blocks.map((block, i) => {
    const trimmed = block.trim();
    if (trimmed.startsWith("## ")) {
      return (
        <h2 key={i} className="text-xl font-black text-dozze-dark tracking-tight mt-10 mb-3">
          {trimmed.replace(/^## /, "")}
        </h2>
      );
    }
    // Bullet list block
    if (trimmed.split("\n").every((l) => l.trim().startsWith("•"))) {
      return (
        <ul key={i} className="space-y-2 my-3">
          {trimmed.split("\n").map((line, j) => (
            <li key={j} className="flex items-start gap-3 text-zinc-600 text-base leading-relaxed">
              <span className="w-1.5 h-1.5 rounded-full bg-dozze-lime mt-2 shrink-0" />
              {line.replace(/^•\s*/, "")}
            </li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="text-zinc-600 text-base leading-relaxed my-3">
        {trimmed}
      </p>
    );
  });
}

export default function PoliticaPrivacidadePage() {
  const { politica_privacidade } = useSiteContent();

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-dozze-dark pt-36 pb-16 relative overflow-hidden">
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "32px 32px" }}
          />
          <div className="container mx-auto px-6 md:px-12 lg:px-24 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl space-y-4"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-white/50 text-xs tracking-widest hover:text-dozze-lime transition-colors mb-4"
              >
                <ArrowLeft size={14} /> Voltar ao início
              </Link>
              <div className="h-1 w-12 bg-dozze-lime" />
              <h1 className="text-4xl md:text-6xl font-black text-white tracking-tight leading-[1.05]">
                Política de<br />
                <span className="text-dozze-lime italic font-thin">Privacidade</span>
              </h1>
              <p className="text-white/50 text-sm tracking-widest">
                Última atualização: {politica_privacidade.updated_at}
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="prose-like"
              >
                {renderBody(politica_privacidade.body)}
              </motion.div>

              <div className="mt-16 pt-8 border-t border-zinc-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-zinc-400 text-sm">
                  Dúvidas? Entre em contato:{" "}
                  <a href="mailto:contato@dozzehm.com" className="text-dozze-dark font-medium hover:text-dozze-lime transition-colors">
                    contato@dozzehm.com
                  </a>
                </p>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-dozze-dark hover:text-dozze-lime transition-colors"
                >
                  <ArrowLeft size={14} /> Voltar ao início
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
