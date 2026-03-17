import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Recrutamento Hoteleiro — Seleção Especializada de Talentos para Hospitalidade",
  description:
    "A DOZZE recruta os melhores profissionais para hotéis, resorts e operações de hospitalidade. Processo seletivo especializado, ágil e alinhado à cultura do seu empreendimento. Encontre os talentos certos para sua equipe.",
  keywords: [
    "recrutamento hoteleiro",
    "seleção de profissionais para hotéis",
    "vagas em hotelaria",
    "emprego em hotel Brasil",
    "recrutamento hospitalidade",
    "talentos hoteleiros",
    "processo seletivo hotel",
    "headhunter hoteleiro",
    "profissionais de hospitalidade",
    "contratação hoteleira Brasil",
    "vagas hotelaria resort",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/recrutamento",
  },
  openGraph: {
    title: "Recrutamento Hoteleiro | DOZZE Hospitalidade",
    description:
      "Seleção especializada de talentos para hotéis e resorts. Processo ágil e alinhado à cultura do seu empreendimento.",
    url: "https://www.dozze.com.br/recrutamento",
    type: "website",
  },
};

export default function RecrutamentoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
