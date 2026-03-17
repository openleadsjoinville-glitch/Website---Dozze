"use client";

import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Linkedin, Mail, ChevronLeft, ChevronRight } from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";
import { useState } from "react";

const VISIBLE = 3;

function LeaderCard({ leader, index }: { leader: ReturnType<typeof useSiteContent>["sobre_leaders"][0]; index: number }) {
  const credentialsList = leader.credentials
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <motion.div
      key={leader.name || index}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -30 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex flex-col gap-6 bg-white p-6 rounded-2xl shadow-sm border border-zinc-100 hover:shadow-xl transition-all duration-500"
    >
      {/* Image Container */}
      <div className="relative group">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-dozze-dark shadow-lg">
          <img
            src={leader.image}
            alt={leader.name}
            className="w-full h-full object-contain object-[center_20%] scale-[1.1] origin-top group-hover:scale-[1.15] transition-all duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dozze-dark/80 via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-6 left-6">
            <h3 className="text-white text-2xl font-black tracking-tighter">{leader.name}</h3>
            <p className="text-dozze-lime text-xs font-bold tracking-widest mt-1">
              {leader.role.split('|')[0].trim()}
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="space-y-6 flex-grow flex flex-col">
        <div className="space-y-4">
          <div className="h-1 w-12 bg-dozze-lime" />
          <p className="text-zinc-600 text-lg leading-relaxed font-light italic">
            &quot;{leader.bio}&quot;
          </p>
        </div>

        {credentialsList.length > 0 && (
          <div className="space-y-4 flex-grow">
            <p className="text-dozze-dark font-bold text-xs tracking-[0.2em] flex items-center gap-2">
              <TrendingUp size={14} className="text-dozze-lime" />
              Expertise
            </p>
            <ul className="space-y-3">
              {credentialsList.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-zinc-500 text-sm leading-tight hover:text-dozze-dark transition-colors">
                  <div className="w-1.5 h-1.5 rounded-full bg-dozze-lime mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="pt-6 flex items-center gap-4 border-t border-zinc-100">
          {leader.linkedin && (
            <a
              href={leader.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-dozze-dark text-white hover:bg-dozze-lime hover:text-dozze-dark transition-all rounded-full"
              title="LinkedIn Profile"
            >
              <Linkedin size={18} />
            </a>
          )}
          {leader.email && (
            <a
              href={`mailto:${leader.email}`}
              className="p-3 bg-zinc-100 text-dozze-dark hover:bg-dozze-dark hover:text-white transition-all rounded-full"
              title="Send Email"
            >
              <Mail size={18} />
            </a>
          )}
          <span className="text-[10px] font-bold tracking-widest text-zinc-400 ml-auto">
            {leader.role.includes('|') ? leader.role.split('|')[1].trim() : ''}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export function Leadership() {
  const { sobre_leaders } = useSiteContent();
  const [page, setPage] = useState(0);

  const totalPages = Math.ceil(sobre_leaders.length / VISIBLE);
  const isCarousel = sobre_leaders.length > VISIBLE;
  const visibleLeaders = isCarousel
    ? sobre_leaders.slice(page * VISIBLE, page * VISIBLE + VISIBLE)
    : sobre_leaders;

  return (
    <section id="lideranca" className="py-24 md:py-32 bg-zinc-100 overflow-hidden">
      <div className="container mx-auto px-4 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl space-y-4"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
              Nossa Liderança
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-dozze-dark tracking-tighter leading-none">
              Quem está à frente <br />
              da <span className="text-dozze-lime">estratégia</span>
            </h2>
            <p className="text-xl text-zinc-500 font-normal leading-relaxed">
              Liderança experiente que integra expertise operacional em hospitalidade, governança jurídica e estruturação financeira, unindo visão estratégica e mentalidade empreendedora para elevar o padrão de gestão e performance dos negócios.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="hidden md:block"
          >
            <div className="text-8xl font-black text-dozze-dark/5 select-none tracking-tighter">
              Leadership
            </div>
          </motion.div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <AnimatePresence mode="wait">
              {visibleLeaders.map((leader, index) => (
                <LeaderCard key={`${page}-${index}`} leader={leader} index={index} />
              ))}
            </AnimatePresence>
          </div>

          {isCarousel && (
            <div className="flex items-center justify-center gap-6 mt-14">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-3 bg-dozze-dark text-white hover:bg-dozze-lime hover:text-dozze-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft size={22} />
              </button>

              <div className="flex gap-2">
                {Array.from({ length: totalPages }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setPage(i)}
                    className={`h-1.5 transition-all duration-300 ${i === page ? 'w-8 bg-dozze-lime' : 'w-4 bg-dozze-dark/20 hover:bg-dozze-dark/40'}`}
                  />
                ))}
              </div>

              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page === totalPages - 1}
                className="p-3 bg-dozze-dark text-white hover:bg-dozze-lime hover:text-dozze-dark transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
