"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useCallback, useEffect } from "react";
import { useSiteContent } from "@/context/site-content-context";

export function Location() {
  const { sobre_localizacao } = useSiteContent();
  const [current, setCurrent] = useState(0);

  const images = sobre_localizacao.carousel_images
    ? sobre_localizacao.carousel_images.split('\n').map(u => u.trim()).filter(Boolean)
    : [];

  const next = useCallback(() => setCurrent((i) => (i + 1) % Math.max(images.length, 1)), [images.length]);
  const prev = useCallback(() => setCurrent((i) => (i - 1 + Math.max(images.length, 1)) % Math.max(images.length, 1)), [images.length]);

  useEffect(() => {
    if (images.length <= 1) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, images.length]);

  return (
    <section id="localizacao" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]"
              >
                Nossa Sede
              </motion.span>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-black text-dozze-dark leading-tight"
              >
                Onde <span className="text-zinc-400">estamos</span>
              </motion.h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-zinc-50 border border-zinc-100 rounded-3xl space-y-6"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 bg-dozze-dark text-dozze-lime rounded-xl">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-dozze-dark mb-1">Endereço</h3>
                  <p className="text-zinc-600 leading-relaxed whitespace-pre-line">
                    {sobre_localizacao.address}
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-zinc-200">
                <a
                  href={sobre_localizacao.maps_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-4 bg-dozze-dark text-white font-bold text-sm tracking-widest hover:bg-dozze-lime hover:text-dozze-dark transition-all group"
                >
                  <Navigation size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  Como chegar
                </a>
              </div>
            </motion.div>

            {/* Google Maps Embed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="rounded-3xl overflow-hidden border border-zinc-100 shadow-md h-64"
            >
              <iframe
                src={sobre_localizacao.maps_embed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="DOZZE - Localização"
              />
            </motion.div>
          </div>

          {/* Carousel */}
          {images.length > 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-3xl overflow-hidden shadow-2xl group"
            >
              {images.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt={`${sobre_localizacao.building_name} - Vista ${i + 1}`}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
                />
              ))}

              <div className="absolute inset-0 bg-gradient-to-t from-dozze-dark/80 via-transparent to-transparent opacity-60" />

              {/* Arrows */}
              {images.length > 1 && (
                <>
                  <button
                    onClick={prev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-black/40 hover:bg-dozze-lime hover:text-dozze-dark text-white rounded-full backdrop-blur-sm transition-all"
                    aria-label="Anterior"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={next}
                    className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 flex items-center justify-center bg-black/40 hover:bg-dozze-lime hover:text-dozze-dark text-white rounded-full backdrop-blur-sm transition-all"
                    aria-label="Próximo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  {/* Dots */}
                  <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrent(i)}
                        className={`h-2 rounded-full transition-all duration-300 ${i === current ? "bg-dozze-lime w-6" : "bg-white/50 w-2"}`}
                      />
                    ))}
                  </div>
                </>
              )}

              <div className="absolute bottom-8 left-8">
                <p className="text-white font-black tracking-widest text-xl">
                  {sobre_localizacao.building_name}
                </p>
                <p className="text-dozze-lime font-bold tracking-[0.2em] text-xs">
                  {sobre_localizacao.city}
                </p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
