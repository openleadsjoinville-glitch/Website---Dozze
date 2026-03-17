export type EventFormat = "online" | "presencial";

export interface Event {
  date: string;
  month: string;
  title: string;
  description: string;
  speaker: string;
  speakerRole: string;
  format: EventFormat;
  location: string;
  duration: string;
  category: string;
  thumb: string;
}

export const events: Event[] = [
  {
    date: "18",
    month: "ABR",
    title: "Liderança na Prática: Do Operacional ao Estratégico",
    description: "Como transformar gestores técnicos em líderes estratégicos que geram cultura e resultado. Um workshop intensivo com metodologias práticas e estudos de caso reais da hospitalidade brasileira.",
    speaker: "Robson Reis",
    speakerRole: "Founder & CEO",
    format: "presencial",
    location: "Balneário Camboriú, SC",
    duration: "4h",
    category: "Liderança",
    thumb: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "25",
    month: "ABR",
    title: "Fluidez Operacional: Processos que Funcionam Sem Você",
    description: "Estruture processos e sistemas que permitam sua operação funcionar com excelência de forma autônoma. Ferramentas práticas para gestores que querem escalar sem depender de si mesmos.",
    speaker: "Wagner Silva",
    speakerRole: "Partner & CFO",
    format: "online",
    location: "Zoom",
    duration: "2h",
    category: "Gestão",
    thumb: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "09",
    month: "MAI",
    title: "Cultura, Engajamento e Retenção de Talentos",
    description: "Ferramentas práticas para construir ambientes de alta performance e reduzir o turnover na hospitalidade. Como alinhar pessoas à cultura do negócio de forma sustentável.",
    speaker: "Ton Marques",
    speakerRole: "Co-Founder & CLSO",
    format: "presencial",
    location: "Florianópolis, SC",
    duration: "3h",
    category: "Pessoas",
    thumb: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "22",
    month: "MAI",
    title: "Gestão Financeira para Hoteleiros",
    description: "Indicadores, governança e controle financeiro para operações hoteleiras sustentáveis e escaláveis. Da leitura de DRE ao planejamento estratégico com foco em rentabilidade.",
    speaker: "Wagner Silva",
    speakerRole: "Partner & CFO",
    format: "online",
    location: "Zoom",
    duration: "2h30",
    category: "Finanças",
    thumb: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "06",
    month: "JUN",
    title: "Compliance & Governança na Hospitalidade",
    description: "Fundamentos jurídicos e de compliance para proteger seu negócio hoteleiro. Estruture bases legais sólidas para crescimento escalável com segurança institucional.",
    speaker: "Ton Marques",
    speakerRole: "Co-Founder & CLSO",
    format: "online",
    location: "Zoom",
    duration: "2h",
    category: "Jurídico",
    thumb: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "19",
    month: "JUN",
    title: "Como Estruturar uma Operação Hoteleira do Zero",
    description: "Passo a passo para estruturar uma operação hoteleira eficiente desde a abertura: padrões, equipes, processos e cultura organizacional.",
    speaker: "Robson Reis",
    speakerRole: "Founder & CEO",
    format: "presencial",
    location: "São Paulo, SP",
    duration: "6h",
    category: "Gestão",
    thumb: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "10",
    month: "JUL",
    title: "Seleção Estratégica: Contratando o Líder Certo",
    description: "Metodologias para identificar, avaliar e contratar líderes alinhados à cultura e às necessidades reais da sua operação hoteleira.",
    speaker: "Robson Reis",
    speakerRole: "Founder & CEO",
    format: "online",
    location: "Zoom",
    duration: "2h",
    category: "Pessoas",
    thumb: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=400&fit=crop&auto=format",
  },
  {
    date: "24",
    month: "JUL",
    title: "Escalabilidade & Expansão de Redes Hoteleiras",
    description: "Estratégias financeiras, jurídicas e operacionais para expandir sua rede hoteleira com segurança, governança e rentabilidade consistente.",
    speaker: "Wagner Silva",
    speakerRole: "Partner & CFO",
    format: "presencial",
    location: "Balneário Camboriú, SC",
    duration: "4h",
    category: "Finanças",
    thumb: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&auto=format",
  },
];
