import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academia de Hospitalidade — Cursos e Treinamentos para Hotéis e Resorts",
  description:
    "A Academia DOZZE oferece cursos presenciais e online para profissionais e líderes do setor hoteleiro. Treinamentos práticos em gestão, atendimento, liderança e cultura de hospitalidade. Capacite sua equipe com os melhores.",
  keywords: [
    "academia de hospitalidade",
    "cursos hoteleiros Brasil",
    "treinamento hoteleiro online",
    "capacitação hoteleira presencial",
    "curso de gestão hoteleira",
    "curso liderança hoteleira",
    "formação em hospitalidade",
    "escola de hotelaria",
    "aperfeiçoamento hoteleiro",
    "treinamento equipe hotel",
    "educação corporativa hoteleira",
    "DOZZE academia",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/academia",
  },
  openGraph: {
    title: "Academia de Hospitalidade | DOZZE",
    description:
      "Cursos presenciais e online para profissionais do setor hoteleiro. Liderança, gestão, atendimento e cultura de hospitalidade.",
    url: "https://www.dozze.com.br/academia",
    type: "website",
  },
};

export default function AcademiaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
