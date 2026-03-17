import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidade — DOZZE Hospitalidade",
  description:
    "Leia a política de privacidade da DOZZE. Saiba como coletamos, usamos e protegemos seus dados pessoais em conformidade com a LGPD.",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: "https://www.dozze.com.br/politica-de-privacidade",
  },
};

export default function PoliticaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
