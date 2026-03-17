"use client";

import { motion } from "framer-motion";
import { Search, UserCheck, ShieldCheck, BarChart3, ArrowRight, MessageCircle, CheckCircle2, Target, Users, Zap } from "lucide-react";
import Link from "next/link";
import { useSiteContent } from "@/context/site-content-context";
import { buildWaLink } from "@/lib/site-content";

const steps = [
  {
    number: "01",
    icon: <Search className="w-6 h-6" />,
    title: "Diagnóstico da Vaga",
    description: "Mapeamos o perfil real necessário para a posição, além do currículo. Entendemos a cultura da operação, os desafios do cargo e o estilo de liderança que vai gerar resultado.",
  },
  {
    number: "02",
    icon: <Users className="w-6 h-6" />,
    title: "Busca Ativa de Talentos",
    description: "Não esperamos candidatos. Mapeamos ativamente o mercado de hospitalidade para encontrar profissionais que raramente estão disponíveis em plataformas convencionais.",
  },
  {
    number: "03",
    icon: <UserCheck className="w-6 h-6" />,
    title: "Avaliação Técnica e Cultural",
    description: "Aplicamos metodologias de assessment comportamental e técnico para validar competências, valores e aderência ao estilo de gestão da operação.",
  },
  {
    number: "04",
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Apresentação e Decisão Segura",
    description: "Entregamos uma shortlist qualificada com pareceres detalhados. Apoiamos o processo de decisão e negociação para garantir uma contratação segura e duradoura.",
  },
];

const differentials = [
  { icon: <Target className="w-5 h-5" />, text: "Especialistas exclusivamente no setor de hospitalidade" },
  { icon: <Zap className="w-5 h-5" />, text: "Rede ativa de talentos em toda a operação hoteleira" },
  { icon: <BarChart3 className="w-5 h-5" />, text: "Assessment comportamental e técnico integrado" },
  { icon: <ShieldCheck className="w-5 h-5" />, text: "Garantia de reposição em caso de desligamento precoce" },
  { icon: <CheckCircle2 className="w-5 h-5" />, text: "Suporte ao onboarding e integração do líder contratado" },
  { icon: <UserCheck className="w-5 h-5" />, text: "Histórico comprovado de alocações de alta performance" },
];

const positions = [
  "Gerente Geral",
  "Diretor de Operações",
  "Gerente de Governança",
  "Gerente de Alimentos & Bebidas",
  "Revenue Manager",
  "Gerente Comercial",
  "Coordenador de Recepção",
  "Gerente de RH & Cultura",
];

export function Recruitment() {
  const content = useSiteContent();
  return (
    <section id="recrutamento" className="py-24 md:py-40 bg-dozze-dark relative overflow-hidden">
      {/* Background glows */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 -right-[10%] w-[500px] h-[500px] bg-dozze-lime rounded-full blur-[200px] opacity-[0.06]" />
        <div className="absolute bottom-0 -left-[10%] w-[500px] h-[500px] bg-blue-900 rounded-full blur-[180px] opacity-10" />
      </div>
      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{ backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)", backgroundSize: "40px 40px" }}
      />

      <div className="container mx-auto px-4 md:px-12 relative z-10">

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24 items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em] mb-6">
              Executive Hunting
            </div>
            <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white leading-[0.9]">
              SELEÇÃO<br />
              <span className="text-dozze-lime italic font-thin">ESTRATÉGICA</span><br />
              <span className="text-white">DE LIDERANÇAS</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-zinc-200 text-xl leading-relaxed font-light">
              Contratar o líder errado custa muito mais do que uma vaga em aberto. A DOZZE posiciona o profissional certo no lugar certo, com metodologia, critério e profundo conhecimento do setor hoteleiro.
            </p>
            <a
              href={buildWaLink(content.whatsapp, 'Olá! Quero saber mais sobre o recrutamento estratégico da DOZZE.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white font-bold text-sm tracking-widest hover:text-dozze-lime transition-colors group"
            >
              <span>FALAR COM A EQUIPE</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        {/* Process steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 border-y border-white/5 overflow-hidden mb-24">
          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-10 bg-dozze-dark hover:bg-white/[0.03] transition-colors duration-500 space-y-6"
            >
              <div className="flex items-center justify-between">
                <span className="text-dozze-lime/30 text-5xl font-bold tracking-tighter leading-none group-hover:text-dozze-lime transition-colors duration-500">
                  {step.number}
                </span>
                <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-dozze-lime group-hover:text-dozze-dark group-hover:border-dozze-lime transition-all duration-500">
                  {step.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white tracking-tight">{step.title}</h3>
              <p className="text-zinc-200 text-sm leading-relaxed font-light">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom grid: differentials + positions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* Differentials */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Por que a <span className="text-dozze-lime">DOZZE</span> para sua seleção
            </h3>
            <div className="space-y-3">
              {differentials.map((d, i) => (
                <motion.div
                  key={d.text}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex items-start gap-4 p-4 border border-white/5 hover:border-dozze-lime/20 hover:bg-white/[0.02] transition-all duration-300"
                >
                  <span className="text-dozze-lime mt-0.5 shrink-0">{d.icon}</span>
                  <p className="text-zinc-300 text-sm font-medium leading-snug">{d.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Positions + CTA */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Alguns profissionais que <span className="text-dozze-lime">recrutamos</span>
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {positions.map((pos, i) => (
                <motion.div
                  key={pos}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-center gap-2 p-3 border border-white/5"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-dozze-lime shrink-0" />
                  <span className="text-zinc-200 text-sm font-medium">{pos}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA block */}
            <div className="p-8 border border-white/10 space-y-4 mt-4">
              <p className="text-dozze-lime text-xs font-bold tracking-widest">PRECISA DE UM LÍDER?</p>
              <p className="text-white/60 text-sm leading-relaxed">
                Entre em contato e nossa equipe inicia o processo de mapeamento em até 48 horas.
              </p>
              <a
                href={buildWaLink(content.whatsapp, 'Olá! Preciso recrutar um líder e quero conhecer o processo da DOZZE.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-6 py-3 bg-dozze-lime text-dozze-dark font-black text-xs tracking-widest hover:bg-white transition-all duration-300 group"
              >
                <MessageCircle className="w-4 h-4" />
                <span>INICIAR PROCESSO</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 pt-16 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <p className="text-white/50 text-sm tracking-widest text-center sm:text-left">
            Conheça em detalhe nossa metodologia de Executive Hunting
          </p>
          <Link
            href="/recrutamento"
            className="inline-flex items-center gap-3 px-10 py-4 bg-dozze-lime text-dozze-dark font-black text-sm tracking-widest hover:bg-white transition-all duration-300 group shrink-0"
          >
            <span>SAIBA MAIS SOBRE O SERVIÇO</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

      </div>
    </section>
  );
}
