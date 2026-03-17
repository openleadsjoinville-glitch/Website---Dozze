import type { Metadata } from "next";
import { Navbar } from "@/components/sections/navbar";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Services } from "@/components/sections/services";
import { Education } from "@/components/sections/education";
import { Recruitment } from "@/components/sections/recruitment";
import { Differentiators } from "@/components/sections/differentiators";
import { MissionVisionValues } from "@/components/sections/mission-vision-values";
import { Leadership } from "@/components/sections/leadership";
import { Location } from "@/components/sections/location";
import { FAQ } from "@/components/sections/faq";
import { Footer } from "@/components/sections/footer";

export const metadata: Metadata = {
  title: "DOZZE | Gestão em Hospitalidade — Consultoria, Treinamento e Franquias Hoteleiras",
  description:
    "A DOZZE é especialista em gestão hoteleira no Brasil. Oferecemos consultoria, treinamento de líderes, recrutamento especializado e franquias para hotéis e resorts. Eleve a performance da sua operação hoteleira.",
  keywords: [
    "gestão hoteleira Brasil",
    "consultoria em hospitalidade",
    "treinamento hoteleiro",
    "recrutamento para hotéis",
    "franquia hoteleira Brasil",
    "hospitality management",
    "gestão de hotéis e resorts",
    "performance hoteleira",
    "liderança hoteleira",
    "DOZZE hospitalidade",
  ],
  alternates: {
    canonical: "https://www.dozze.com.br",
  },
  openGraph: {
    title: "DOZZE | Gestão em Hospitalidade",
    description:
      "Consultoria, treinamento, recrutamento e franquias para hotéis e resorts em todo o Brasil.",
    url: "https://www.dozze.com.br",
    type: "website",
  },
};

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-zinc-950 font-sans">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <Services />
        <Education />
        <Recruitment />
        <Differentiators />
          <MissionVisionValues />
          <Leadership />
          <Location />
          <FAQ />
      </main>
      <Footer />
    </div>
  );
}
