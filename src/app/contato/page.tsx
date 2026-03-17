"use client";

import { useState } from "react";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Linkedin,
  Instagram,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

export default function ContatoPage() {
  const { contato_hero, contact } = useSiteContent();
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const contactInfo = [
    {
      title: "Telefone Comercial",
      value: contact.phone,
      icon: <Phone className="w-6 h-6" />,
      href: `tel:${contact.phone.replace(/\D/g, "")}`,
      isExternal: false,
    },
    {
      title: "E-mail Direto",
      value: contact.email,
      icon: <Mail className="w-6 h-6" />,
      href: `mailto:${contact.email}`,
      isExternal: false,
    },
    {
      title: "Localização Sede",
      value: contact.address_full,
      icon: <MapPin className="w-6 h-6" />,
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address_full)}`,
      isExternal: true,
    },
  ];

  const socialLinks = [
    { name: "LinkedIn", icon: <Linkedin className="w-5 h-5" />, href: "https://www.linkedin.com/company/dozzebusiness" },
    { name: "Instagram", icon: <Instagram className="w-5 h-5" />, href: "https://www.instagram.com/dozzehm/" },
  ];

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      phone: (form.elements.namedItem("phone") as HTMLInputElement).value,
      company: (form.elements.namedItem("company") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLSelectElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const json = await res.json();
        throw new Error(json.error || "Erro ao enviar mensagem");
      }
      setSuccess(true);
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao enviar. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full bg-zinc-50 border border-zinc-100 p-5 focus:border-dozze-lime focus:outline-none transition-all rounded-none";

  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        {/* Header Section */}
        <section className="container mx-auto px-4 md:px-12 mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/10 text-dozze-dark text-xs font-bold tracking-[0.2em] mb-6">
              Entre em Contato
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-dozze-dark tracking-tighter leading-none mb-8">
              {contato_hero.title}
            </h1>
            <p className="text-xl text-zinc-600 leading-relaxed font-normal">
              {contato_hero.subtitle}
            </p>
          </motion.div>
        </section>

        {/* Contact Form & Info Grid */}
        <section className="container mx-auto px-4 md:px-12 pb-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
            {/* Form Side */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-12"
            >
              <div className="space-y-4">
                <h2 className="text-3xl font-black text-dozze-dark tracking-tight">Fale com a gente</h2>
                <p className="text-zinc-500 text-lg">
                  Preencha o formulário e nossa equipe estratégica entrará em contato em breve.
                </p>
              </div>

              {success ? (
                <div className="flex flex-col items-center justify-center py-16 space-y-4 text-center border border-dozze-lime/20 bg-dozze-lime/5">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-dozze-lime/20">
                    <CheckCircle2 className="w-8 h-8 text-dozze-lime" />
                  </div>
                  <h3 className="text-2xl font-black text-dozze-dark tracking-tight">Mensagem enviada!</h3>
                  <p className="text-zinc-500 text-sm max-w-sm leading-relaxed">
                    Recebemos sua mensagem e nossa equipe estratégica entrará em contato em breve.
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="mt-2 px-8 py-3 bg-dozze-dark text-white text-xs font-black tracking-widest uppercase hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-300"
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-dozze-dark tracking-widest">Nome Completo *</label>
                      <input name="name" type="text" placeholder="Seu nome" required className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-dozze-dark tracking-widest">E-mail Corporativo *</label>
                      <input name="email" type="email" placeholder="seuemail@empresa.com" required className={inputClass} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-dozze-dark tracking-widest">Telefone/WhatsApp</label>
                      <input name="phone" type="tel" placeholder="(00) 00000-0000" className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-dozze-dark tracking-widest">Empresa/Hotel</label>
                      <input name="company" type="text" placeholder="Nome do seu negócio" className={inputClass} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-dozze-dark tracking-widest">Assunto de Interesse *</label>
                    <select name="subject" required className={inputClass}>
                      <option value="">Selecione um assunto</option>
                      <option>Administração Hoteleira</option>
                      <option>Educação Corporativa</option>
                      <option>Seleção de Lideranças</option>
                      <option>Diagnóstico Estratégico</option>
                      <option>Outro</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold text-dozze-dark tracking-widest">Como podemos ajudar?</label>
                      <span className="text-xs text-zinc-400 tracking-wide">Opcional</span>
                    </div>
                    <textarea
                      name="message"
                      rows={6}
                      placeholder="Descreva brevemente sua necessidade"
                      className="w-full bg-zinc-50 border border-zinc-100 p-5 focus:border-dozze-lime focus:outline-none transition-all rounded-none resize-none"
                    />
                  </div>

                  {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-6 bg-dozze-dark text-white font-black tracking-widest hover:bg-dozze-lime hover:text-dozze-dark transition-all duration-500 flex items-center justify-center gap-3 disabled:opacity-60"
                  >
                    {submitting ? (
                      <><Loader2 size={18} className="animate-spin" />Enviando...</>
                    ) : (
                      <>Enviar Mensagem <Send size={18} /></>
                    )}
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info Side */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-16"
            >
              <div className="space-y-10">
                <h2 className="text-3xl font-black text-dozze-dark tracking-tight">Canais de Atendimento</h2>
                <div className="space-y-8">
                  {contactInfo.map((info) => (
                    <a
                      key={info.title}
                      href={info.href}
                      target={info.isExternal ? "_blank" : undefined}
                      rel={info.isExternal ? "noopener noreferrer" : undefined}
                      className="flex items-start gap-6 group"
                    >
                      <div className="p-4 bg-dozze-lime/10 text-dozze-dark rounded-2xl group-hover:bg-dozze-lime transition-all duration-300">
                        {info.icon}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-dozze-dark tracking-widest mb-1 group-hover:text-dozze-lime transition-colors">{info.title}</h4>
                        <p className="text-xl font-bold text-dozze-dark leading-tight">{info.value}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              <div className="p-12 bg-dozze-dark text-white rounded-[2.5rem] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-dozze-lime/10 rounded-full -mr-16 -mt-16 blur-2xl" />
                <div className="relative z-10 space-y-6">
                  <h3 className="text-2xl font-black tracking-tight leading-none text-dozze-lime">
                    SIGA A DOZZE NAS REDES SOCIAIS
                  </h3>
                  <div className="flex gap-4">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-4 bg-white/5 hover:bg-dozze-lime hover:text-dozze-dark transition-all rounded-none"
                        title={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-2xl border border-zinc-100">
                <iframe
                  src="https://maps.google.com/maps?q=Al.+Rolf+Colin,+138,+América,+Joinville,+SC,+Brasil&output=embed"
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localização DOZZE - Joinville SC"
                />
              </div>

              <div className="pt-8 border-t border-zinc-100 flex items-center gap-6">
                <div className="w-12 h-[2px] bg-dozze-lime shrink-0" />
                <p className="text-zinc-500 font-normal leading-relaxed">
                  Nossa equipe estratégica está em Joinville-SC, atendendo operações em todo o território nacional.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
