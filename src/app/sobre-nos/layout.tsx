import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Nós — Quem é a DOZZE Hospitalidade",
  description:
    "Conheça a DOZZE: empresa brasileira especializada em gestão e hospitalidade. Nossa missão é ativar a identidade de líderes hoteleiros para gerar performance, cultura de excelência e crescimento sustentável.",
  keywords: [
    "sobre a DOZZE",
    "empresa de hospitalidade Brasil",
    "quem é a DOZZE",
    "missão visão valores hospitalidade",
    "liderança hoteleira",
    "cultura de hospitalidade",
    "consultoria hoteleira Brasil",
    "gestão hoteleira empresa",
    "hospitalidade excelência",
    "time DOZZE",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br/sobre-nos",
  },
  openGraph: {
    title: "Sobre Nós | DOZZE Hospitalidade",
    description:
      "Conheça a DOZZE: missão, visão, valores e o time por trás da maior referência em gestão hoteleira no Brasil.",
    url: "https://www.dozze.com.br/sobre-nos",
    type: "website",
  },
};

export default function SobreNosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
