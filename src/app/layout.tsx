import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { VisualEditsMessenger } from "orchids-visual-edits";
import { ExitIntentPopup } from "@/components/sections/exit-intent-popup";
import { SiteContentProvider } from "@/context/site-content-context";
import { getSiteContent } from "@/lib/get-site-content";
import { AnalyticsTracker } from "@/components/analytics-tracker";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const dynamic = 'force-dynamic'

const SITE_URL = "https://www.dozze.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DOZZE | Gestão em Hospitalidade — Treinamento, Recrutamento e Consultoria Hoteleira",
    template: "%s | DOZZE Hospitalidade",
  },
  description:
    "A DOZZE ativa a identidade de líderes do setor hoteleiro para gerar fluidez, performance e crescimento sustentável. Consultoria, treinamento, recrutamento e franquias para hotéis e resorts em todo o Brasil.",
  keywords: [
    "gestão hoteleira",
    "consultoria hoteleira",
    "treinamento hoteleiro",
    "recrutamento hoteleiro",
    "hospitalidade",
    "hospitality management",
    "franquia hoteleira",
    "academia de hospitalidade",
    "gestão de hotéis",
    "serviços hoteleiros",
    "liderança em hospitalidade",
    "desenvolvimento de líderes hoteleiros",
    "performance hoteleira",
    "cultura de hospitalidade",
    "DOZZE",
    "hotel Brasil",
    "resort Brasil",
    "gestão de resorts",
    "capacitação hoteleira",
    "excelência em hospitalidade",
  ],
  authors: [{ name: "DOZZE Hospitalidade", url: SITE_URL }],
  creator: "DOZZE Hospitalidade",
  publisher: "DOZZE Hospitalidade",
  category: "Hospitality Management",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
    languages: {
      "pt-BR": SITE_URL,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "DOZZE Hospitalidade",
    title: "DOZZE | Gestão em Hospitalidade — Consultoria, Treinamento e Recrutamento",
    description:
      "Ativamos a identidade de líderes do setor hoteleiro para gerar fluidez, performance e crescimento sustentável. Consultoria, treinamento, recrutamento e franquias hoteleiras.",
    images: [
      {
        url: "/og-image.png",
        width: 1080,
        height: 1080,
        alt: "DOZZE Hospitalidade — Gestão em Hospitalidade",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DOZZE | Gestão em Hospitalidade",
    description:
      "Consultoria, treinamento, recrutamento e franquias para hotéis e resorts. Excelência em hospitalidade no Brasil.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [{ url: "/icon.png", type: "image/png" }],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
    shortcut: "/icon.png",
  },
  // verification: {
  //   google: "SEU_CODIGO_GOOGLE_SEARCH_CONSOLE",  // adicione após verificar no Google Search Console
  // },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DOZZE Hospitalidade",
  alternateName: "DOZZE",
  url: SITE_URL,
  logo: `${SITE_URL}/dozze-logo.png`,
  description:
    "Empresa especializada em gestão, consultoria, treinamento e recrutamento para o setor de hospitalidade. Ativamos líderes hoteleiros para gerar performance e crescimento sustentável.",
  sameAs: [
    "https://www.linkedin.com/company/dozze",
    "https://www.instagram.com/dozze",
  ],
  address: {
    "@type": "PostalAddress",
    addressCountry: "BR",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer service",
    availableLanguage: "Portuguese",
  },
  areaServed: {
    "@type": "Country",
    name: "Brasil",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de Hospitalidade",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Consultoria Hoteleira",
          description: "Consultoria estratégica para gestão e performance de hotéis e resorts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Treinamento em Hospitalidade",
          description: "Programas de capacitação para líderes e equipes do setor hoteleiro.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Recrutamento Hoteleiro",
          description: "Seleção especializada de profissionais para hotéis e resorts.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Franquia Hoteleira",
          description: "Modelo de franquia para expansão de negócios no setor de hospitalidade.",
        },
      },
    ],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteContent = await getSiteContent();

  return (
    <html lang="pt-BR">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <SiteContentProvider initialContent={siteContent}>
          <AnalyticsTracker />
          {children}
          <ExitIntentPopup />
          <VisualEditsMessenger />
        </SiteContentProvider>
      </body>
    </html>
  );
}
