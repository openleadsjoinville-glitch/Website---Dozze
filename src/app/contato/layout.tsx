import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contato — Fale com a DOZZE Hospitalidade",
  description:
    "Entre em contato com a DOZZE. Estamos prontos para ajudar hotéis, resorts e empreendimentos de hospitalidade a elevar sua performance. Solicite uma consultoria ou treinamento personalizado.",
  keywords: [
    "contato DOZZE",
    "falar com consultoria hoteleira",
    "solicitar consultoria hotel",
    "contratar treinamento hoteleiro",
    "contato hospitalidade",
    "DOZZE atendimento",
    "consultoria hoteleira orçamento",
    "hotel suporte gestão",
    "hospitalidade contato Brasil",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/contato",
  },
  openGraph: {
    title: "Contato | DOZZE Hospitalidade",
    description:
      "Fale com a DOZZE e descubra como podemos transformar a gestão do seu hotel ou resort.",
    url: "https://www.dozze.com.br/contato",
    type: "website",
  },
};

export default function ContatoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
