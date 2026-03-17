"use client";

import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { motion } from "framer-motion";
import { 
  Building2, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Globe, 
  Award,
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import { useSiteContent } from "@/context/site-content-context";

export default function FranquiaPage() {
  const { franquia_hero } = useSiteContent();
  const benefits = [
    {
      title: "Modelo de Negócio Testado",
      text: "Oferecemos um modelo operacional robusto e validado, focado em alta rentabilidade e eficiência extrema.",
      icon: <Building2 className="w-6 h-6" />
    },
    {
      title: "Suporte Especializado",
      text: "Acompanhamento integral da nossa equipe de especialistas em hospitalidade, do jurídico à operação.",
      icon: <Users className="w-6 h-6" />
    },
    {
      title: "Marca de Autoridade",
      text: "Utilize o selo de qualidade DOZZE, sinônimo de excelência e inovação no mercado hoteleiro.",
      icon: <Award className="w-6 h-6" />
    },
    {
      title: "Tecnologia de Ponta",
      text: "Acesso a sistemas de gestão e processos proprietários que garantem a fluidez da sua operação.",
      icon: <ShieldCheck className="w-6 h-6" />
    },
    {
      title: "Crescimento Sustentável",
      text: "Estratégias de expansão e posicionamento de mercado pensadas para o longo prazo.",
      icon: <TrendingUp className="w-6 h-6" />
    },
    {
      title: "Rede de Contatos",
      text: "Faça parte de um ecossistema seleto de parceiros e investidores do setor de hospitalidade.",
      icon: <Globe className="w-6 h-6" />
    }
  ];

  const steps = [
    "Análise de Perfil e Viabilidade",
    "Apresentação do Plano de Negócio",
    "Assinatura do Pré-Contrato",
    "Treinamento e Implantação",
    "Lançamento e Suporte Contínuo"
  ];

  return (
    <div className="flex min-h-screen flex-col bg-white overflow-x-hidden">
      <Navbar />
      <main className="flex-1 pt-32 pb-24">
        {/* Header Section */}
        <section className="container mx-auto px-4 md:px-12 mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <div className="h-1 w-20 bg-dozze-lime mb-8" />
            <h1 className="text-5xl md:text-7xl font-black text-dozze-dark tracking-tighter leading-none mb-8">
              {franquia_hero.title}
            </h1>
            <p className="text-xl md:text-2xl text-zinc-600 leading-relaxed font-normal">
              {franquia_hero.subtitle}
            </p>
          </motion.div>
        </section>

        {/* Hero Image / Content Section */}
        <section className="bg-zinc-950 py-24 text-white">
          <div className="container mx-auto px-4 md:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl md:text-5xl font-black tracking-tighter leading-tight">
                  Por que ser um <br />
                  <span className="text-dozze-lime italic font-light">franqueado?</span>
                </h2>
                <p className="text-zinc-400 text-lg leading-relaxed">
                  {franquia_hero.description}
                </p>
                <div className="space-y-4">
                  {steps.map((step, idx) => (
                    <div key={idx} className="flex items-center gap-4 group">
                      <div className="w-8 h-8 rounded-full border border-dozze-lime/30 flex items-center justify-center text-xs font-bold text-dozze-lime group-hover:bg-dozze-lime group-hover:text-dozze-dark transition-colors">
                        0{idx + 1}
                      </div>
                      <span className="text-zinc-300 font-medium tracking-wider text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-square bg-zinc-900 border border-white/5 relative overflow-hidden">
                   <div className="absolute inset-0 bg-gradient-to-br from-dozze-lime/20 to-transparent opacity-50" />
                   <div className="p-12 flex flex-col justify-end h-full relative z-10">
                      <p className="text-4xl font-light italic text-white/20 mb-4 tracking-tighter">Impacto.</p>
                      <p className="text-4xl font-light italic text-white/40 mb-4 tracking-tighter">Performance.</p>
                      <p className="text-4xl font-light italic text-white/60 mb-4 tracking-tighter">Resultado.</p>
                      <p className="text-4xl font-black text-dozze-lime tracking-tighter">DOZZE SYSTEM</p>
                   </div>
                </div>
                <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-dozze-lime/10 blur-3xl rounded-full" />
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Grid */}
        <section className="py-24">
          <div className="container mx-auto px-4 md:px-12">
            <div className="text-center mb-20">
               <h2 className="text-4xl md:text-6xl font-black text-dozze-dark tracking-tighter mb-4">Vantagens Exclusivas</h2>
               <p className="text-zinc-500 max-w-2xl mx-auto text-lg">
                 Todo o ecossistema DOZZE à disposição da sua unidade.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-8 border border-zinc-100 hover:border-dozze-lime/30 transition-all duration-300 group hover:shadow-lg hover:shadow-dozze-lime/5"
                >
                  <div className="text-dozze-lime mb-6 group-hover:scale-110 transition-transform duration-300">
                    {benefit.icon}
                  </div>
                  <h3 className="text-xl font-bold text-dozze-dark tracking-tight mb-4 group-hover:text-dozze-lime transition-colors">
                    {benefit.title}
                  </h3>
                  <p className="text-zinc-500 leading-relaxed">
                    {benefit.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="container mx-auto px-4 md:px-12 py-12">
          <div className="bg-dozze-dark p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-dozze-lime/5 rounded-full -mr-32 -mt-32" />
            <div className="relative z-10 space-y-8 max-w-3xl mx-auto">
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tighter leading-tight">
                Interessado em abrir uma <span className="text-dozze-lime italic font-light">unidade?</span>
              </h2>
              <p className="text-zinc-400 text-lg">
                Preencha nossa ficha de qualificação inicial e receba o dossiê completo da franquia DOZZE.
              </p>
              <a
                href={franquia_hero.cta_href}
                className="px-12 py-5 bg-dozze-lime text-dozze-dark font-black tracking-widest hover:bg-white transition-all duration-500 inline-flex items-center gap-4 mx-auto"
              >
                {franquia_hero.cta_text} <ChevronRight size={20} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
