import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Franquia Hoteleira — Invista no Setor de Hospitalidade com a DOZZE",
  description:
    "Expanda seus negócios com a franquia DOZZE. Modelo de negócio testado e validado no setor de hospitalidade, com suporte completo de especialistas. Ideal para investidores e empreendedores hoteleiros no Brasil.",
  keywords: [
    "franquia hoteleira Brasil",
    "franquia de hospitalidade",
    "investir em hotelaria",
    "franquia DOZZE",
    "modelo de negócio hoteleiro",
    "empreender no setor hoteleiro",
    "franchising hospitalidade",
    "oportunidade de franquia hotel",
    "negócio hoteleiro lucrativo",
    "expandir negócio hospitalidade",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/franquia",
  },
  openGraph: {
    title: "Franquia Hoteleira | DOZZE Hospitalidade",
    description:
      "Modelo de franquia testado para investidores que querem empreender no setor de hospitalidade com suporte completo.",
    url: "https://www.dozze.com.br/franquia",
    type: "website",
  },
};

export default function FranquiaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
