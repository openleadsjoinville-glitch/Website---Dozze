"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { useSiteContent } from "@/context/site-content-context";
import { buildWaLink } from "@/lib/site-content";

export function FAQ() {
  const content = useSiteContent();
  const faqs = [
    {
      question: "Como saber se meu hotel precisa de gestão profissional?",
      answer: "Alguns sinais são claros: dificuldade em manter padrões, alto turnover de equipe, falta de indicadores confiáveis, decisões operacionais baseadas em urgência e resultados financeiros inconsistentes. Quando isso acontece, a profissionalização da gestão se torna essencial para organizar a operação, reduzir riscos e liberar o verdadeiro potencial do negócio."
    },
    {
      question: "Para quem é a Administração Hoteleira da DOZZE?",
      answer: "A Administração Hoteleira da DOZZE é indicada para investidores e proprietários que desejam profissionalizar a gestão de seus hotéis, especialmente em três cenários: empreendimentos sem estrutura operacional consolidada, hotéis independentes em fase de organização e operações com potencial de crescimento que precisam de gestão mais eficiente, processos claros e liderança preparada."
    },
    {
      question: "Quais os diferenciais da Educação Corporativa da DOZZE?",
      answer: "A Educação Corporativa da DOZZE é desenvolvida por profissionais com experiência real na operação da hospitalidade. Nossos programas priorizam liderança, cultura organizacional e comportamento, integrando conceitos de performance e ferramentas práticas aplicáveis no dia a dia de hotéis, gastronomia e eventos."
    },
    {
      question: "Por que escolher a Seleção Estratégica em vez de recrutamento tradicional?",
      answer: "Na hospitalidade, muitos desafios não estão apenas nos processos, mas nas pessoas que ocupam posições-chave sem preparo ou alinhamento cultural. A DOZZE realiza um diagnóstico da operação antes do processo de seleção, garantindo que o líder escolhido esteja alinhado à cultura, aos objetivos e ao momento estratégico do negócio."
    },
    {
      question: "O que muda na prática com a gestão da DOZZE?",
      answer: "A gestão da DOZZE traz mais organização, previsibilidade e controle para a operação. Reduz riscos operacionais e financeiros, melhora a fluidez dos processos, fortalece a liderança das equipes e contribui para a valorização do ativo no longo prazo, além de elevar a consistência da experiência do hóspede."
    },
    {
      question: "Como funciona o acompanhamento após a contratação de um líder?",
      answer: "A DOZZE acompanha o processo de integração do líder à cultura, aos padrões operacionais e aos sistemas de gestão do hotel. Esse acompanhamento garante alinhamento com as equipes, fortalecimento da liderança e conexão com os objetivos estratégicos da operação."
    },
    {
      question: "A DOZZE atua apenas com hotéis?",
      answer: "Não. Embora a hotelaria seja o núcleo da nossa atuação, a DOZZE também desenvolve projetos para negócios de hospitalidade como restaurantes, resorts, empreendimentos de lazer e operações com foco em eventos e experiência do cliente."
    },
    {
      question: "A DOZZE substitui a gestão atual do hotel?",
      answer: "Depende do projeto. A DOZZE pode assumir a administração da operação, atuar na profissionalização da gestão existente ou apoiar em áreas específicas como liderança, processos, cultura e desenvolvimento de equipes."
    },
    {
      question: "Como iniciar um projeto com a DOZZE?",
      answer: "O primeiro passo é uma conversa estratégica para compreender o momento da operação, os desafios e os objetivos do negócio. A partir desse diagnóstico inicial, avaliamos qual modelo de atuação da DOZZE (administração, educação corporativa ou seleção estratégica de lideranças) é mais adequado para o projeto."
    }
  ];

  return (
    <section id="faq" className="py-24 md:py-32 bg-zinc-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-block px-4 py-1 bg-dozze-lime/20 text-dozze-lime text-xs font-bold tracking-[0.2em]">
              Dúvidas Frequentes
            </div>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-dozze-dark leading-none">
              Perguntas <br /><span className="text-dozze-lime">Frequentes</span>
            </h2>
            <p className="text-zinc-600 text-xl leading-relaxed font-normal">
              Encontre respostas para as principais dúvidas sobre nossos serviços de administração hoteleira, educação corporativa e seleção estratégica de lideranças para a hospitalidade.
            </p>
            <div className="pt-8">
               <div className="p-10 bg-dozze-dark text-white space-y-6">
                  <p className="text-lg font-bold tracking-widest text-dozze-lime">Não encontrou sua resposta?</p>
                  <p className="text-white/60 text-base leading-relaxed">Entre em contato conosco e nossa equipe terá prazer em ajudar.</p>
                  <a href={buildWaLink(content.whatsapp, 'Olá! Vim pelo site da DOZZE e gostaria de saber mais sobre os serviços de gestão hoteleira.')} target="_blank" rel="noopener noreferrer" className="inline-block text-base font-bold text-white hover:text-dozze-lime underline underline-offset-8 decoration-dozze-lime tracking-widest transition-colors">Falar com um consultor</a>
               </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b border-zinc-100">
                  <AccordionTrigger className="text-left py-8 text-xl font-bold text-dozze-dark tracking-tight hover:text-dozze-lime transition-colors">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-500 text-lg font-normal leading-relaxed pb-8 pr-12">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
