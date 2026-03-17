import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Serviços — Consultoria, Treinamento e Gestão Hoteleira",
  description:
    "Descubra os serviços da DOZZE: consultoria estratégica hoteleira, treinamento de equipes e líderes, recrutamento especializado e programas de capacitação para hotéis e resorts em todo o Brasil.",
  keywords: [
    "serviços de consultoria hoteleira",
    "treinamento para hotéis",
    "gestão hoteleira serviços",
    "capacitação equipe hoteleira",
    "consultoria para resorts",
    "hospitalidade serviços profissionais",
    "melhoria de performance hoteleira",
    "diagnóstico hoteleiro",
    "reestruturação hoteleira",
    "serviços hospitalidade Brasil",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/servicos",
  },
  openGraph: {
    title: "Serviços | DOZZE Hospitalidade",
    description:
      "Consultoria estratégica, treinamento de líderes e equipes, diagnóstico e reestruturação operacional para hotéis e resorts.",
    url: "https://www.dozze.com.br/servicos",
    type: "website",
  },
};

export default function ServicosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
