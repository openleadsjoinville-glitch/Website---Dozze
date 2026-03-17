// Shared types and utilities — safe to import from client and server components

export type TrainingFormat = 'online' | 'presencial'

export interface TrainingEvent {
  date: string       // "18"
  month: string      // "ABR"
  title: string
  description: string
  speaker: string
  speakerRole: string
  format: TrainingFormat
  location: string   // "Balneário Camboriú, SC" or "Zoom"
  duration: string   // "4h"
  category: string   // "Liderança"
  thumb: string      // image URL
  cta_href: string   // WhatsApp or registration link
}

export interface ServicePilar {
  title: string
  subtitle: string
  description: string
  features: string  // newline-separated
  footerText: string
}

export interface ServiceDiff {
  title: string
  description: string
}

export interface AcademiaMethodologyStep {
  number: string
  title: string
  description: string
}

export interface AcademiaProgram {
  title: string
  description: string
  items: string  // newline-separated
  saiba_mais_href: string
}

export interface RecrutamentoStep {
  number: string
  title: string
  description: string
  detail: string
}

export interface RecrutamentoDiff {
  title: string
  description: string
}

export interface RecrutamentoPosition {
  role: string
  level: string
}

export interface Leader {
  name: string
  role: string
  image: string
  bio: string
  credentials: string // newline-separated list
  linkedin: string
  email: string
}

export interface SiteContent {
  // ── Global ───────────────────────────────────────────────────────
  whatsapp: { number: string }
  contact: {
    phone: string
    email: string
    address: string       // short, used in footer
    address_full: string  // full address for contact page
  }

  // ── Home ─────────────────────────────────────────────────────────
  home_hero: {
    bg_image: string
    title: string
    rotating_words: string   // newline-separated, e.g. "hospitalidade.\nHotelaria."
    cta1_text: string
    cta1_href: string
    cta2_text: string
    cta2_href: string
  }
  home_about: {
    badge: string
    title: string
    quote: string
    body: string
    founder_name: string
    founder_role: string
    image: string
    essence_title: string
    essence_text: string
  }

  // ── Sobre Nós ────────────────────────────────────────────────────
  sobre_hero: { badge: string; tagline: string; title: string; subtitle: string }
  sobre_leaders: Leader[]
  sobre_missao_visao: {
    section_title: string   // "O que nos move todos os dias."
    description: string     // paragraph below title
    missao_title: string
    missao_text: string
    visao_title: string
    visao_text: string
    valores_title: string
    valores_list: string    // newline-separated
  }
  sobre_localizacao: {
    address: string         // multi-line display address
    maps_link: string       // "Como chegar" button URL
    maps_embed: string      // iFrame src
    building_name: string   // "Rolf Colin Corporate"
    city: string            // "Joinville, SC"
    carousel_images: string // newline-separated image URLs
  }
  sobre_cta: {
    title: string
    button_text: string
    button_href: string
  }

  // ── Serviços ─────────────────────────────────────────────────────
  servicos_hero: {
    badge: string
    tagline: string
    title: string
    subtitle: string
    hero_tags: string   // newline-separated
  }
  servicos_intro: {
    badge: string
    title: string       // use \n for line breaks
    description: string
  }
  servicos_pilares: ServicePilar[]
  servicos_diferenciais_intro: {
    badge: string
    title: string
    description: string
    quote: string
  }
  servicos_diferenciais: ServiceDiff[]
  servicos_cta: {
    badge: string
    title: string
    description: string
    trust1_label: string; trust1_sub: string
    trust2_label: string; trust2_sub: string
    trust3_label: string; trust3_sub: string
    btn1_text: string;  btn1_href: string
    btn2_text: string;  btn2_href: string
    footer_note: string
  }

  // ── Academia ─────────────────────────────────────────────────────
  academia_hero: {
    badge: string
    title: string
    subtitle: string
    cta_text: string
    cta_href: string
    cta2_text: string
  }
  academia_sobre: {
    badge: string
    title: string    // \n splits plain line from lime-italic line
    body1: string
    body2: string
    body3: string
    diff1: string; diff2: string; diff3: string
    diff4: string; diff5: string; diff6: string
  }
  academia_metodologia: {
    badge: string
    title: string    // \n splits plain line from lime-italic line
  }
  academia_metodologia_steps: AcademiaMethodologyStep[]
  academia_programas: {
    badge: string
    title: string    // \n splits plain line from lime-italic line
  }
  academia_programas_list: AcademiaProgram[]
  academia_eventos_intro: {
    badge: string
    title: string
  }
  academia_cta: {
    badge: string
    title: string
    description: string
    btn_text: string
    btn_href: string
  }
  academia_events: TrainingEvent[]

  // ── Recrutamento ─────────────────────────────────────────────────
  recrutamento_hero: {
    badge: string
    title: string
    subtitle: string
    cta1_text: string
    cta1_href: string
    cta2_text: string
    cta2_href: string
    stat1_value: string; stat1_label: string
    stat2_value: string; stat2_label: string
    stat3_value: string; stat3_label: string
  }
  recrutamento_problema: {
    badge: string
    title: string
    subtitle: string
    point1_title: string; point1_desc: string
    point2_title: string; point2_desc: string
    point3_title: string; point3_desc: string
  }
  recrutamento_processo: {
    badge: string
    title: string    // \n splits plain from lime-italic second line
  }
  recrutamento_processo_steps: RecrutamentoStep[]
  recrutamento_diferenciais: {
    badge: string
    title: string    // \n splits plain from lime-italic second line
  }
  recrutamento_diferenciais_cards: RecrutamentoDiff[]
  recrutamento_posicoes: {
    badge: string
    title: string    // \n splits plain from lime-italic second line
    description: string
    cta_text: string
    cta_href: string
  }
  recrutamento_posicoes_list: RecrutamentoPosition[]
  recrutamento_vagas_intro: {
    badge: string
    title: string    // \n splits plain from lime-italic second line
    description: string
  }
  recrutamento_banco_talentos: {
    badge: string
    title: string    // \n splits plain from lime-italic second line
    body1: string
    body2: string
    areas_list: string   // newline-separated
    card_badge: string
    card_title: string
    card_body: string
    card_items: string   // newline-separated checklist
    card_btn_text: string
    card_footer_note: string
  }
  recrutamento_cta: {
    badge: string
    title_line1: string
    title_line2: string
    title_line3: string
    body: string
    btn1_text: string; btn1_href: string
    btn2_text: string; btn2_href: string
    trust1: string; trust2: string; trust3: string
  }
  recrutamento_modal: {
    title: string
    success_title: string
    success_body: string
    success_note: string
    footer_note: string
    submit_text: string
    areas_list: string     // newline-separated
    geo_list: string       // newline-separated
    salary_list: string    // newline-separated
  }

  // ── Franquia ─────────────────────────────────────────────────────
  franquia_hero: {
    title: string
    subtitle: string
    description: string
    cta_text: string
    cta_href: string
  }

  // ── Contato ──────────────────────────────────────────────────────
  contato_hero: {
    title: string
    subtitle: string
  }

  // ── Política de Privacidade ───────────────────────────────────────
  politica_privacidade: {
    updated_at: string
    body: string  // sections separated by \n\n; lines starting with ## = headings
  }
}

const WA = (msg: string) =>
  `https://wa.me/554730302218?text=${encodeURIComponent(msg)}`

export const defaultContent: SiteContent = {
  whatsapp: {
    number: '554730302218',
  },
  contact: {
    phone: '+55 (47) 3030-2218',
    email: 'contato@dozzehm.com',
    address: 'Joinville - SC',
    address_full: 'Al. Rolf Colin, 138 - América, Joinville - SC, 89204-070',
  },
  home_hero: {
    bg_image: '/servicos-hero.webp',
    title: 'Somos um ecossistema de performance em',
    rotating_words: 'hospitalidade.\nHotelaria.\nGastronomia.\nEventos.',
    cta1_text: 'Conheça a DOZZE',
    cta1_href: '#sobre',
    cta2_text: 'Fale com um especialista',
    cta2_href: WA('Olá! Vim pelo site da DOZZE e gostaria de saber mais sobre os serviços de gestão hoteleira.'),
  },
  home_about: {
    badge: 'Nossa História',
    title: 'Transformando a hospitalidade através da gestão estratégica',
    quote: 'A DOZZE nasce da experiência prática e da inquietação com um desafio recorrente: operações bem estruturadas no papel, mas fragilizadas na liderança e na cultura.',
    body: 'Atuamos como parceiros estratégicos de hotéis e investidores, ajudando a estruturar operações para que pessoas, equipes e negócios evoluam com saúde integral e direção clara.',
    founder_name: 'Robson Reis',
    founder_role: 'Fundador & Diretor Executivo',
    image: '/about-image.png',
    essence_title: 'A Essência DOZZE',
    essence_text: 'Ativar a identidade de líderes para gerar fluidez, performance e crescimento sustentável na hospitalidade.',
  },
  sobre_hero: {
    badge: 'Quem Somos',
    tagline: 'Administração · Educação · Seleção',
    title: 'Nossa Essência & Cultura',
    subtitle: 'A DOZZE nasceu da experiência prática e da inquietação com um desafio recorrente: operações bem estruturadas no papel, mas fragilizadas na liderança e na cultura.',
  },
  sobre_leaders: [
    {
      name: 'ROBSON REIS',
      role: 'Founder & CEO | CRA/SC 6-02531',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f8d62d81-ca55-4da8-af0b-a146ceb3dc75/robson-1772195665637.png?width=8000&height=8000&resize=contain',
      bio: 'Executivo com mais de duas décadas de atuação na hospitalidade, com trajetória construída da operação à liderança estratégica. Especialista em gestão hoteleira, expansão e estruturação de operações, com foco no desenvolvimento de líderes e na construção de operações consistentes, eficientes e rentáveis.',
      credentials: 'Estruturação e Expansão de Operações Hoteleiras\nDesenvolvimento de Lideranças na Hospitalidade\nEstratégia e Cultura Organizacional\nImplantação de Padrões e Modelos de Gestão',
      linkedin: 'https://www.linkedin.com/in/sourobsonreis/',
      email: 'robson@dozzehm.com',
    },
    {
      name: 'TON MARQUES',
      role: 'Co-Founder & CLSO | OAB/AP 3186',
      image: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f8d62d81-ca55-4da8-af0b-a146ceb3dc75/ton-1772195665707.png?width=8000&height=8000&resize=contain',
      bio: 'Advogado empresarial com sólida atuação em estruturação de empresas, governança corporativa e mitigação de riscos. Especialista na construção de bases jurídicas seguras para crescimento escalável, com foco em compliance, proteção institucional e desenvolvimento sustentável dos negócios.',
      credentials: 'Estruturação Jurídica e Governança Corporativa\nCompliance e Mitigação de Riscos\nPlanejamento Estratégico Empresarial\nSegurança Jurídica para Expansão de Negócios',
      linkedin: 'https://www.linkedin.com/in/warlengton-marques-a2b8b4181/',
      email: 'ton@dozzehm.com',
    },
    {
      name: 'WAGNER SILVA',
      role: 'Partner & CFO',
      image: '/wagner-silva.png',
      bio: 'Executivo com mais de 20 anos de experiência em gestão estratégica e estruturação financeira de negócios. Especialista em governança financeira, expansão empresarial e captação de investimentos, com atuação em projetos de grande escala e alta complexidade no Brasil.',
      credentials: 'Estruturação Financeira e Governança\nCaptação de Investimentos\nExpansão e Reestruturação de Negócios\nEstratégia Empresarial e M&A',
      linkedin: 'https://www.linkedin.com/in/administradorwagner/',
      email: 'wagner@dozzehm.com',
    },
  ],
  sobre_missao_visao: {
    section_title: 'O que nos\nmove todos\nos dias.',
    description: 'Nossa cultura é baseada na hospitalidade que cuida de verdade. Unimos eficiência operacional ao desenvolvimento humano.',
    missao_title: 'Missão',
    missao_text: 'Impulsionar a performance de negócios de hospitalidade por meio da administração hoteleira, da educação corporativa e da seleção estratégica de lideranças.',
    visao_title: 'Visão',
    visao_text: 'Ser referência no Brasil como ecossistema de performance em hospitalidade.',
    valores_title: 'Valores',
    valores_list: 'Pessoas\nLiderança\nHospitalidade\nIntegridade\nRentabilidade',
  },
  sobre_localizacao: {
    address: 'Al. Rolf Colin, 138 - América\nJoinville - SC, 89204-070',
    maps_link: 'https://www.google.com/maps/search/?api=1&query=Al.+Rolf+Colin,+138+-+América,+Joinville+-+SC,+89204-070',
    maps_embed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3579.857!2d-48.8457!3d-26.2898!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94debca012345678%3A0x0!2sAl.%20Rolf%20Colin%2C%20138%20-%20Am%C3%A9rica%2C%20Joinville%20-%20SC%2C%2089204-070!5e0!3m2!1spt-BR!2sbr!4v1699999999999',
    building_name: 'Rolf Colin Corporate',
    city: 'Joinville, SC',
    carousel_images: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/project-uploads/f8d62d81-ca55-4da8-af0b-a146ceb3dc75/Rolf-Colin-Corporate-2-resized-1772196244740.jpeg?width=8000&height=8000&resize=contain\n/rolf-colin-2.jpg\n/rolf-colin-3.jpg\n/rolf-colin-4.jpg\n/rolf-colin-5.png',
  },
  sobre_cta: {
    title: 'Converse com nossos especialistas e descubra como elevar o padrão de gestão e performance do seu negócio.',
    button_text: 'Fale com a gente',
    button_href: WA('Olá! Vim pelo site da DOZZE e gostaria de saber mais sobre os serviços de gestão hoteleira.'),
  },
  servicos_hero: {
    badge: 'Nossas Soluções',
    tagline: 'Hotelaria · Gastronomia · Eventos',
    title: 'Conheça nossos Serviços',
    subtitle: 'Uma gestão completa, modular e inteligente. Ativamos cada pilar da hospitalidade para gerar fluidez, performance e resultados reais.',
    hero_tags: '12 Pilares de Gestão\nAbordagem Modular\nResultados Mensuráveis',
  },
  servicos_intro: {
    badge: 'Nossa Expertise',
    title: 'Administração\nHoteleira.',
    description: 'Não apenas operamos. Ativamos identidades e estruturamos cada pilar da gestão hoteleira para gerar fluidez e resultados.',
  },
  servicos_pilares: [
    { title: 'Implantação, Transição & Pré-Operação', subtitle: '', description: 'Estruturação completa de novos hotéis, conversões de bandeira ou transições operacionais, garantindo início ou retomada da operação com segurança e padrão.', features: 'Implantação de processos e sistemas\nEstruturação de equipes e lideranças\nPreparação operacional para abertura\nTransição entre gestões ou marcas\nAcompanhamento nos primeiros ciclos', footerText: 'Reduzir riscos na largada e acelerar a maturidade da operação.' },
    { title: 'Gestão Operacional & Performance', subtitle: '', description: 'Organização da operação diária do hotel, definição de rotinas, padronização de processos e acompanhamento da execução, assegurando eficiência, segurança e qualidade no atendimento.', features: 'Definição de rotinas diárias\nPadronização de processos\nAcompanhamento de execução\nEficiência operacional\nQualidade no atendimento', footerText: 'Transformar rotina operacional em consistência, eficiência e resultado.' },
    { title: 'Gestão de Pessoas, Cultura & Liderança', subtitle: '', description: 'Integração com os pilares da DOZZE para formar equipes alinhadas, estáveis e produtivas.', features: 'Desenvolvimento de líderes\nEstruturação de equipes\nCultura organizacional\nSaúde integral\nAvaliação de desempenho', footerText: 'Formar líderes e equipes capazes de sustentar performance, cultura e resultado no longo prazo.' },
    { title: 'Qualidade Operacional & Auditoria', subtitle: '', description: 'Estruturação, monitoramento e controle contínuo dos padrões operacionais e de serviço, garantindo aderência às diretrizes da marca.', features: 'Definição de padrões de serviço\nVisitas técnicas e auditorias\nAvaliação de conformidade\nPlanos de ação corretiva\nGarantia de qualidade', footerText: 'Manter o padrão vivo, proteger o posicionamento e assegurar qualidade consistente.' },
    { title: 'Comercial, Distribuição & Revenue Management', subtitle: '', description: 'Estruturação comercial orientada a resultado para maximizar receita com inteligência.', features: 'Gestão de canais de venda\nEstratégia tarifária (RM)\nPositionamento comercial\nMix de canais de distribuição\nAnálise de demanda e ocupação', footerText: 'Maximizar receita com inteligência, não apenas vender mais.' },
    { title: 'Tecnologia, Sistemas & Inteligência de Dados', subtitle: '', description: 'Implantação, integração e governança dos principais sistemas hoteleiros, transformando dados em inteligência.', features: 'PMS, RMS e Channel Manager\nMotor de Reservas\nIntegrações entre sistemas\nGovernança de dados\nInteligência operacional', footerText: 'Transformar tecnologia em inteligência, evitando retrabalho e decisões baseadas em achismo.' },
    { title: 'Gestão Administrativa & Financeira', subtitle: '', description: 'Controle financeiro completo da operação para garantir previsibilidade e saúde do negócio.', features: 'Planejamento orçamentário\nAcompanhamento de DRE\nGestão de custos e contratos\nHomologação de fornecedores\nFluxo de caixa e relatórios', footerText: 'Garantir controle, previsibilidade e saúde financeira da operação.' },
    { title: 'Compliance, Segurança & Gestão de Riscos', subtitle: '', description: 'Gestão de conformidade legal e mitigação de riscos, protegendo pessoas, operação e patrimônio.', features: 'Conformidade regulatória\nSegurança do hóspede e equipe\nProtocolos operacionais de risco\nApoio à governança da marca\nMitigação de passivos', footerText: 'Evitar passivos, incidentes e riscos reputacionais.' },
    { title: 'Manutenção, Engenharia & Infraestrutura', subtitle: '', description: 'Planejamento e controle da manutenção para proteger o patrimônio e evitar surpresas operacionais.', features: 'Rotinas preventivas e corretivas\nPreservação do ativo hoteleiro\nSegurança das instalações\nControle de equipamentos\nRedução de custos por falhas', footerText: 'Proteger o patrimônio e evitar surpresas.' },
    { title: 'Gastronomia, Eventos & Performance em A&B', subtitle: '', description: 'Gestão estratégica de alimentos, bebidas e eventos para transformar A&B em resultado.', features: 'Estruturação gastronômica\nControle de custos e CMV\nDesenvolvimento de cardápios\nPlanejamento de experiências\nExecução de eventos', footerText: 'Transformar A&B em resultado, não em problema.' },
    { title: 'Experiência do Hóspede & Reputação Digital', subtitle: '', description: 'Gestão integrada da jornada do hóspede, usando a reputação como ativo comercial e de fidelização.', features: 'Padronização da experiência\nMonitoramento de satisfação\nGestão ativa de avaliações\nRespostas estratégicas\nFidelização e percepção de marca', footerText: 'Uso da reputação como ativo comercial e de fidelização.' },
    { title: 'Gestão de Ativos Hoteleiros', subtitle: 'Asset Management', description: 'Atuação estratégica junto à propriedade para garantir que a operação esteja alinhada aos objetivos financeiros do investimento.', features: 'Análise de performance do ativo\nBenchmark competitivo\nEstratégia de valorização do ativo\nInterface com investidores\nAnálise de CAPEX e ROI\nAvaliação de resultados operacionais', footerText: 'Garantir que o hotel performe como operação e também como investimento.' },
  ],
  servicos_diferenciais_intro: {
    badge: 'Diferenciais',
    title: 'O que nos torna únicos na hospitalidade',
    description: 'Diferenciamo-nos por organizar a gestão para gerar fluidez, pessoas desenvolvidas e resultados consistentes de ponta a ponta.',
    quote: 'Na DOZZE, a operação é conduzida com gestão estruturada e liderança desenvolvida, ativando o potencial humano para que o negócio prospere com clareza e consistência.',
  },
  servicos_diferenciais: [
    { title: 'Gestão Integrada', description: 'Integramos administração, educação e seleção estratégica de lideranças, garantindo coerência entre operação, pessoas e resultados.' },
    { title: 'Fluidez Operacional', description: 'Organizamos processos e sistemas para que equipes operem sem ruído, retrabalho ou desgaste.' },
    { title: 'Redução de Riscos', description: 'Protegemos o investimento por meio de governança estruturada, padrões claros, auditorias e práticas de compliance.' },
    { title: 'Saúde Integral', description: 'Promovemos o equilíbrio físico, mental e emocional das equipes, reconhecendo que bem-estar sustentável é base para performance e longevidade dos negócios.' },
    { title: 'Seleção Estratégica', description: 'Posicionamos o líder certo no lugar certo, reduzindo turnover, prevenindo erros críticos de gestão e fortalecendo a cultura da operação.' },
    { title: 'Impacto Real', description: 'Educação corporativa aplicada à realidade da hospitalidade, conectando liderança, cultura e execução.' },
    { title: 'Experiência Prática', description: 'Metodologias próprias baseadas em vivência real de operação, com mais de 100 ferramentas práticas de gestão e desenvolvimento.' },
    { title: 'Resultados Consistentes', description: 'Decisões orientadas por eficiência, governança e desenvolvimento de pessoas, gerando valor sustentável no longo prazo.' },
  ],
  servicos_cta: {
    badge: 'Próximo passo',
    title: 'Seu negócio tem potencial para mais.',
    description: 'Nossos pilares podem ser aplicados de forma modular ou como ecossistema completo. Comece com uma conversa estratégica, sem compromisso.',
    trust1_label: '12 Pilares', trust1_sub: 'de gestão integrada',
    trust2_label: '+20 Anos',   trust2_sub: 'de experiência',
    trust3_label: '3 Frentes',  trust3_sub: 'Adm. · Edu. · Sel.',
    btn1_text: 'Solicitar Diagnóstico Gratuito',
    btn1_href: WA('Olá! Vim pelo site da DOZZE e gostaria de solicitar um diagnóstico da minha operação hoteleira.'),
    btn2_text: 'Falar com um especialista',
    btn2_href: WA('Olá! Vim pelo site da DOZZE e gostaria de saber mais sobre os serviços de gestão hoteleira.'),
    footer_note: 'Resposta em até 24 horas úteis · Sem compromisso',
  },
  academia_hero: {
    badge: 'EDUCAÇÃO CORPORATIVA',
    title: 'EDUCAÇÃO CORPORATIVA & LIDERANÇA',
    subtitle: 'Desenvolvemos os líderes que a hospitalidade precisa. Programas, palestras e ferramentas construídas a partir da realidade operacional, não de sala de aula.',
    cta_text: 'FALAR COM A ACADEMIA',
    cta_href: WA('Olá! Quero saber mais sobre a Academia Dozze.'),
    cta2_text: 'VER PRÓXIMOS EVENTOS',
  },
  academia_sobre: {
    badge: 'Educação Corporativa DOZZE',
    title: 'Formação que nasce\nda operação real',
    body1: 'A maioria dos programas de educação corporativa é desenvolvida em contextos distantes da realidade da hospitalidade. Teoria que soa bem em sala de aula, mas que não sobrevive ao primeiro turno.',
    body2: 'A Academia DOZZE nasce diferente. Cada conteúdo, cada ferramenta, cada metodologia foi construída a partir de mais de duas décadas de vivência real em operações hoteleiras, da recepção à diretoria.',
    body3: 'Formamos líderes que entendem o negócio, conectam pessoas à cultura e convertem conhecimento em resultado concreto.',
    diff1: 'Metodologia própria baseada em operação real',
    diff2: 'Conteúdo 100% voltado para a hospitalidade',
    diff3: 'Mais de 20 anos de vivência acumulada',
    diff4: 'Formação com base em governança e compliance',
    diff5: 'Ferramentas práticas aplicáveis no dia seguinte',
    diff6: 'Acompanhamento pós-formação estruturado',
  },
  academia_metodologia: {
    badge: 'Nossa Metodologia',
    title: 'Como desenvolvemos\nlíderes de verdade',
  },
  academia_metodologia_steps: [
    { number: '01', title: 'Diagnóstico', description: 'Mapeamento das necessidades reais da liderança e da operação antes de qualquer intervenção educacional.' },
    { number: '02', title: 'Conteúdo Aplicado', description: 'Programas construídos com base na vivência real da hospitalidade, não em teoria genérica de gestão.' },
    { number: '03', title: 'Prática Guiada', description: 'Ferramentas, simulações e estudos de caso que transferem conhecimento para a realidade do aluno.' },
    { number: '04', title: 'Acompanhamento', description: 'Suporte pós-formação para garantir que o aprendizado se converta em transformação real na operação.' },
  ],
  academia_programas: {
    badge: 'Nossos Programas',
    title: 'Formatos para cada\nnecessidade',
  },
  academia_programas_list: [
    {
      title: 'Academia de Liderança',
      description: 'Programa de formação continuada para líderes da hospitalidade. Do gestor operacional ao diretor estratégico: desenvolvemos quem sustenta a cultura e o resultado do negócio.',
      items: 'Módulos presenciais e online\nMentoria individual com especialistas DOZZE\nCertificação ao final do programa\nComunidade exclusiva de líderes',
      saiba_mais_href: WA('Olá! Quero saber mais sobre o programa da Academia Dozze.'),
    },
    {
      title: 'Treinamento In Company',
      description: 'Programas customizados para equipes e lideranças da sua operação. Conteúdo desenvolvido a partir do diagnóstico da sua realidade, aplicado no seu ambiente, com sua linguagem.',
      items: 'Diagnóstico organizacional prévio\nConteúdo 100% personalizado\nAplicação no seu hotel ou rede\nRelatório de resultados e evolução',
      saiba_mais_href: WA('Olá! Quero saber mais sobre o programa da Academia Dozze.'),
    },
    {
      title: 'Palestras & Workshops',
      description: 'Encontros de alto impacto para acelerar o desenvolvimento de lideranças. Temas práticos, conteúdo direto e aplicação imediata, presenciais ou online.',
      items: 'Temas customizáveis por demanda\nFormatos de 2h a 8h\nPresencial ou remoto\nDisponível para eventos do setor',
      saiba_mais_href: WA('Olá! Quero saber mais sobre o programa da Academia Dozze.'),
    },
    {
      title: 'Conteúdo Digital',
      description: 'Materiais, ferramentas e recursos de aprendizagem disponíveis para equipes e gestores que buscam desenvolvimento contínuo no ritmo da operação.',
      items: '+100 ferramentas práticas de gestão\nPlaybooks operacionais\nTemplates e checklists prontos\nAtualizações constantes',
      saiba_mais_href: WA('Olá! Quero saber mais sobre o programa da Academia Dozze.'),
    },
  ],
  academia_eventos_intro: {
    badge: 'Agenda 2026',
    title: 'Palestras & Workshops',
  },
  academia_cta: {
    badge: 'Vamos conversar',
    title: 'Pronto para desenvolver sua liderança?',
    description: 'Entre em contato e descubra qual programa da Academia DOZZE melhor se encaixa na sua realidade operacional.',
    btn_text: 'FALAR COM UM ESPECIALISTA',
    btn_href: WA('Olá! Quero saber mais sobre a Academia Dozze e seus programas.'),
  },
  academia_events: [
    {
      date: '18', month: 'ABR',
      title: 'Liderança na Prática: Do Operacional ao Estratégico',
      description: 'Como transformar gestores técnicos em líderes estratégicos que geram cultura e resultado. Um workshop intensivo com metodologias práticas e estudos de caso reais da hospitalidade brasileira.',
      speaker: 'Robson Reis', speakerRole: 'Founder & CEO',
      format: 'presencial', location: 'Balneário Camboriú, SC', duration: '4h', category: 'Liderança',
      thumb: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '25', month: 'ABR',
      title: 'Fluidez Operacional: Processos que Funcionam Sem Você',
      description: 'Estruture processos e sistemas que permitam sua operação funcionar com excelência de forma autônoma. Ferramentas práticas para gestores que querem escalar sem depender de si mesmos.',
      speaker: 'Wagner Silva', speakerRole: 'Partner & CFO',
      format: 'online', location: 'Zoom', duration: '2h', category: 'Gestão',
      thumb: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '09', month: 'MAI',
      title: 'Cultura, Engajamento e Retenção de Talentos',
      description: 'Ferramentas práticas para construir ambientes de alta performance e reduzir o turnover na hospitalidade. Como alinhar pessoas à cultura do negócio de forma sustentável.',
      speaker: 'Ton Marques', speakerRole: 'Co-Founder & CLSO',
      format: 'presencial', location: 'Florianópolis, SC', duration: '3h', category: 'Pessoas',
      thumb: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '22', month: 'MAI',
      title: 'Gestão Financeira para Hoteleiros',
      description: 'Indicadores, governança e controle financeiro para operações hoteleiras sustentáveis e escaláveis. Da leitura de DRE ao planejamento estratégico com foco em rentabilidade.',
      speaker: 'Wagner Silva', speakerRole: 'Partner & CFO',
      format: 'online', location: 'Zoom', duration: '2h30', category: 'Finanças',
      thumb: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '06', month: 'JUN',
      title: 'Compliance & Governança na Hospitalidade',
      description: 'Fundamentos jurídicos e de compliance para proteger seu negócio hoteleiro. Estruture bases legais sólidas para crescimento escalável com segurança institucional.',
      speaker: 'Ton Marques', speakerRole: 'Co-Founder & CLSO',
      format: 'online', location: 'Zoom', duration: '2h', category: 'Jurídico',
      thumb: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '19', month: 'JUN',
      title: 'Como Estruturar uma Operação Hoteleira do Zero',
      description: 'Passo a passo para estruturar uma operação hoteleira eficiente desde a abertura: padrões, equipes, processos e cultura organizacional.',
      speaker: 'Robson Reis', speakerRole: 'Founder & CEO',
      format: 'presencial', location: 'São Paulo, SP', duration: '6h', category: 'Gestão',
      thumb: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '10', month: 'JUL',
      title: 'Seleção Estratégica: Contratando o Líder Certo',
      description: 'Metodologias para identificar, avaliar e contratar líderes alinhados à cultura e às necessidades reais da sua operação hoteleira.',
      speaker: 'Robson Reis', speakerRole: 'Founder & CEO',
      format: 'online', location: 'Zoom', duration: '2h', category: 'Pessoas',
      thumb: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
    {
      date: '24', month: 'JUL',
      title: 'Escalabilidade & Expansão de Redes Hoteleiras',
      description: 'Estratégias financeiras, jurídicas e operacionais para expandir sua rede hoteleira com segurança, governança e rentabilidade consistente.',
      speaker: 'Wagner Silva', speakerRole: 'Partner & CFO',
      format: 'presencial', location: 'Balneário Camboriú, SC', duration: '4h', category: 'Finanças',
      thumb: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop&auto=format',
      cta_href: WA('Olá! Quero me inscrever em um evento da Academia Dozze.'),
    },
  ],
  recrutamento_hero: {
    badge: 'Executive Hunting',
    title: 'SELEÇÃO ESTRATÉGICA DE LIDERANÇAS',
    subtitle: 'Contratar o líder errado custa muito mais do que uma vaga em aberto. A DOZZE posiciona o profissional certo no lugar certo, com metodologia, critério e profundo conhecimento do setor hoteleiro.',
    cta1_text: 'Iniciar Processo Seletivo',
    cta1_href: WA('Olá! Quero saber mais sobre o recrutamento estratégico da DOZZE.'),
    cta2_text: 'Como Funciona',
    cta2_href: '#processo',
    stat1_value: '48h', stat1_label: 'para início do mapeamento',
    stat2_value: '100%', stat2_label: 'foco em hospitalidade',
    stat3_value: 'Garantia', stat3_label: 'de reposição inclusa',
  },
  recrutamento_problema: {
    badge: 'O Desafio',
    title: 'Uma contratação errada é cara demais',
    subtitle: 'Na hotelaria, a liderança define tudo: o time, a cultura, os resultados e a reputação do seu ativo.',
    point1_title: 'Alto custo de turnover',
    point1_desc: 'Substituir um gerente geral custa entre 50% e 200% do salário anual. Uma contratação errada impacta toda a equipe.',
    point2_title: 'Tempo desperdiçado',
    point2_desc: 'Processos seletivos mal conduzidos consomem meses e ainda resultam em contratações inadequadas.',
    point3_title: 'Impacto nos resultados',
    point3_desc: 'Um líder sem fit cultural ou técnico compromete a operação, a equipe e a rentabilidade do ativo.',
  },
  recrutamento_processo: {
    badge: 'Metodologia',
    title: 'Nosso processo\nem 4 etapas',
  },
  recrutamento_processo_steps: [
    { number: '01', title: 'Diagnóstico da Vaga', description: 'Mapeamos o perfil real necessário para a posição, além do currículo. Entendemos a cultura da operação, os desafios do cargo e o estilo de liderança que vai gerar resultado.', detail: 'Realizamos entrevistas com gestores e stakeholders, análise do organograma e mapeamento dos desafios específicos do cargo. O resultado é um briefing completo e preciso.' },
    { number: '02', title: 'Busca Ativa de Talentos', description: 'Não esperamos candidatos. Mapeamos ativamente o mercado de hospitalidade para encontrar profissionais que raramente estão disponíveis em plataformas convencionais.', detail: 'Utilizamos nossa rede exclusiva no setor hoteleiro, abordagem direta a profissionais em posição sênior e banco ativo de talentos construído ao longo de anos de mercado.' },
    { number: '03', title: 'Avaliação Técnica e Cultural', description: 'Aplicamos metodologias de assessment comportamental e técnico para validar competências, valores e aderência ao estilo de gestão da operação.', detail: 'Entrevistas estruturadas por competência, testes técnicos customizados para a hotelaria, análise de referências profissionais e mapeamento de perfil comportamental (DISC/MBTI).' },
    { number: '04', title: 'Apresentação e Decisão Segura', description: 'Entregamos uma shortlist qualificada com pareceres detalhados. Apoiamos o processo de decisão e negociação para garantir uma contratação segura e duradoura.', detail: 'Apresentação de 3 a 5 candidatos qualificados com laudo completo de assessment. Suporte em negociação salarial e construção do pacote de benefícios alinhado ao mercado.' },
  ],
  recrutamento_diferenciais: {
    badge: 'Por que a DOZZE',
    title: 'O que nos diferencia\nna seleção',
  },
  recrutamento_diferenciais_cards: [
    { title: 'Especialidade Exclusiva em Hospitalidade', description: 'Não somos uma consultoria generalista. Toda nossa expertise e rede de relacionamentos foi construída dentro do setor hoteleiro.' },
    { title: 'Rede Ativa de Talentos', description: 'Banco exclusivo de profissionais de hospitalidade mapeados ativamente. Acessamos candidatos que não estão no mercado aberto.' },
    { title: 'Assessment Integrado', description: 'Avaliação comportamental e técnica combinada, desenvolvida especificamente para lideranças no setor de hospitalidade.' },
    { title: 'Garantia de Reposição', description: 'Em caso de desligamento do profissional contratado dentro do prazo de garantia, realizamos nova busca sem custo adicional.' },
    { title: 'Suporte ao Onboarding', description: 'Acompanhamos a integração do profissional contratado, apoiando a adaptação e os primeiros meses na nova posição.' },
    { title: 'Histórico Comprovado', description: 'Alocações de alta performance em hotéis de diferentes tamanhos e categorias, com resultados mensuráveis e referenciáveis.' },
  ],
  recrutamento_posicoes: {
    badge: 'Posições',
    title: 'Alguns profissionais\nque recrutamos',
    description: 'Atuamos em todo o espectro de liderança hoteleira, do nível de coordenação à alta diretoria. Nossa rede cobre diferentes categorias, tamanhos e segmentos da hospitalidade.',
    cta_text: 'FALAR COM A EQUIPE',
    cta_href: WA('Olá! Preciso recrutar um líder e quero conhecer o processo da DOZZE.'),
  },
  recrutamento_posicoes_list: [
    { role: 'Gerente Geral', level: 'Diretoria' },
    { role: 'Diretor de Operações', level: 'Diretoria' },
    { role: 'Gerente de Governança', level: 'Gestão' },
    { role: 'Gerente de Alimentos & Bebidas', level: 'Gestão' },
    { role: 'Revenue Manager', level: 'Gestão' },
    { role: 'Gerente Comercial', level: 'Gestão' },
    { role: 'Coordenador de Recepção', level: 'Coordenação' },
    { role: 'Gerente de RH & Cultura', level: 'Gestão' },
    { role: 'Controller Hoteleiro', level: 'Gestão' },
    { role: 'Gerente de Manutenção', level: 'Gestão' },
    { role: 'Supervisor de Eventos', level: 'Coordenação' },
    { role: 'Chefe de Cozinha', level: 'Gestão' },
  ],
  recrutamento_vagas_intro: {
    badge: 'Processos Abertos',
    title: 'Vagas em\naberto agora.',
    description: 'Selecionamos lideranças para hotéis e redes de hospitalidade em todo o Brasil. Veja as posições disponíveis.',
  },
  recrutamento_banco_talentos: {
    badge: 'Banco de Talentos',
    title: 'Seja o primeiro a\nser chamado.',
    body1: 'Cadastre seu perfil no nosso banco de talentos. Quando surgir uma oportunidade compatível com suas competências, a DOZZE entra em contato.',
    body2: 'Buscamos constantemente profissionais de alta performance para hotéis e redes de hospitalidade em todo o Brasil. Liderança, gestão operacional, governança, A&B, comercial e muito mais.',
    areas_list: 'Liderança & Diretoria\nOperações Hoteleiras\nAlimentos & Bebidas\nRevenue & Comercial\nGovernança & Qualidade\nRH & Cultura\nManutenção & Engenharia\nEventos & Lazer',
    card_badge: 'Envie seu perfil',
    card_title: 'Entre para o nosso banco de talentos',
    card_body: 'Envie seu currículo via WhatsApp com uma breve apresentação do seu perfil e das posições que tem interesse.',
    card_items: 'Perfil analisado por especialistas em hospitalidade\nNotificação quando surgir vaga compatível\nProcesso confidencial e discreto\nSem custo para o candidato',
    card_btn_text: 'ENVIAR MEU CURRÍCULO',
    card_footer_note: 'Resposta em até 48h úteis · 100% confidencial',
  },
  recrutamento_cta: {
    badge: 'Próximo passo',
    title_line1: 'Sua próxima',
    title_line2: 'grande contratação',
    title_line3: 'começa aqui.',
    body: 'Nossa equipe inicia o processo de mapeamento em até 48 horas após o briefing. Sem burocracia, sem espera.',
    btn1_text: 'Iniciar Processo Seletivo',
    btn1_href: WA('Olá! Preciso recrutar um líder e quero conhecer o processo da DOZZE.'),
    btn2_text: 'Falar com um especialista',
    btn2_href: WA('Olá! Quero saber mais sobre o recrutamento estratégico da DOZZE.'),
    trust1: 'Resposta em até 48 horas',
    trust2: 'Garantia de reposição inclusa',
    trust3: '100% foco em hospitalidade',
  },
  recrutamento_modal: {
    title: 'Envie seu currículo',
    success_title: 'Currículo recebido!',
    success_body: 'Seu perfil foi enviado com sucesso. Nossa equipe analisará sua candidatura e entrará em contato quando surgir uma oportunidade compatível.',
    success_note: 'Prazo de resposta: até 48h úteis',
    footer_note: 'Processo 100% confidencial · Sem custo para o candidato',
    submit_text: 'Enviar',
    areas_list: 'Liderança & Diretoria\nOperações Hoteleiras\nAlimentos & Bebidas\nRevenue & Comercial\nGovernança & Qualidade\nRH & Cultura\nManutenção & Engenharia\nEventos & Lazer\nOutra',
    geo_list: 'Qualquer lugar do Brasil\nSul do Brasil (PR, SC, RS)\nSudeste (SP, RJ, MG, ES)\nCentro-Oeste (GO, MT, MS, DF)\nNordeste\nNorte\nApenas minha cidade/estado atual\nDisponível para morar fora do país',
    salary_list: 'Até R$ 3.000\nR$ 3.000 – R$ 5.000\nR$ 5.000 – R$ 8.000\nR$ 8.000 – R$ 12.000\nR$ 12.000 – R$ 18.000\nR$ 18.000 – R$ 25.000\nAcima de R$ 25.000\nA combinar',
  },
  franquia_hero: {
    title: 'Expanda com a DOZZE',
    subtitle: 'Seja parte da rede que está redefinindo a gestão da hospitalidade no Brasil. Leve a metodologia DOZZE para sua região e transforme o mercado local.',
    description: 'A franquia DOZZE é mais do que um modelo de negócio; é uma parceria estratégica para quem busca excelência operacional e impacto real no setor hoteleiro. Oferecemos toda a estrutura necessária para que você foque no que importa: o crescimento.',
    cta_text: 'Quero ser franqueado',
    cta_href: '/contato',
  },
  contato_hero: {
    title: 'Pronto Para o Próximo Nível?',
    subtitle: 'Fale com nossos especialistas e descubra como a DOZZE pode transformar a gestão e a performance do seu negócio.',
  },
  politica_privacidade: {
    updated_at: '16 de março de 2026',
    body: `## 1. Quem somos
A DOZZE Hospitality Management ("DOZZE", "nós") é uma empresa especializada em gestão hoteleira, educação corporativa e seleção de lideranças, com sede em Joinville – SC, Brasil. Esta Política de Privacidade descreve como coletamos, usamos, armazenamos e protegemos seus dados pessoais, em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018 — LGPD).

## 2. Dados que coletamos
Coletamos os seguintes dados pessoais por meio do nosso site e formulários:

• Nome completo, e-mail, telefone e WhatsApp — fornecidos voluntariamente em formulários de contato, candidatura ou inscrição em eventos.
• Currículo (arquivo PDF) — quando enviado ao banco de talentos ou processo seletivo.
• Área de atuação, pretensão salarial e disponibilidade geográfica — fornecidos no processo de candidatura.
• Dados de navegação (endereço IP, páginas visitadas, data e hora de acesso) — coletados automaticamente para fins de análise e melhoria do site.

## 3. Finalidade do tratamento
Utilizamos seus dados para:

• Responder solicitações de contato e dúvidas enviadas por meio do site.
• Gerir candidaturas e processos seletivos.
• Notificar sobre eventos, treinamentos e oportunidades compatíveis com seu perfil.
• Analisar o desempenho e a usabilidade do site (analytics).
• Cumprir obrigações legais e regulatórias.

## 4. Base legal
O tratamento dos seus dados baseia-se nas seguintes hipóteses previstas na LGPD:

• Consentimento (art. 7º, I) — quando você preenche e envia um formulário no site.
• Legítimo interesse (art. 7º, IX) — para análise de métricas internas e melhoria dos serviços.
• Cumprimento de obrigação legal (art. 7º, II) — quando exigido por lei.

## 5. Compartilhamento de dados
Não vendemos nem cedemos seus dados pessoais a terceiros. Podemos compartilhá-los apenas com:

• Prestadores de serviço que nos auxiliam na operação do site e armazenamento de dados, sempre sob obrigação contratual de confidencialidade.
• Autoridades competentes, quando exigido por lei ou ordem judicial.

## 6. Retenção dos dados
Seus dados são mantidos pelo tempo necessário para cumprir as finalidades descritas nesta política ou conforme exigido por lei. Dados de candidaturas são retidos por até 2 anos. Você pode solicitar a exclusão a qualquer momento.

## 7. Cookies e tecnologias de rastreamento
Utilizamos cookies de sessão e cookies analíticos para melhorar sua experiência de navegação e entender como o site é utilizado. Ao continuar navegando, você concorda com o uso de cookies conforme esta política. Você pode desativá-los nas configurações do seu navegador, o que pode afetar algumas funcionalidades do site.

## 8. Seus direitos como titular
Nos termos da LGPD, você tem direito a:

• Confirmar a existência de tratamento dos seus dados.
• Acessar, corrigir ou atualizar seus dados pessoais.
• Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários.
• Revogar o consentimento a qualquer momento.
• Solicitar a portabilidade dos dados a outro fornecedor.
• Obter informações sobre o compartilhamento dos seus dados.

Para exercer seus direitos, entre em contato pelo e-mail: contato@dozzehm.com

## 9. Segurança
Adotamos medidas técnicas e organizacionais adequadas para proteger seus dados contra acesso não autorizado, perda, alteração ou divulgação indevida.

## 10. Alterações nesta política
Esta Política de Privacidade pode ser atualizada periodicamente. Recomendamos verificá-la regularmente. A data da última atualização está indicada no topo desta página.

## 11. Contato e Encarregado (DPO)
Em caso de dúvidas sobre esta política ou sobre o tratamento dos seus dados, entre em contato:

E-mail: contato@dozzehm.com
Telefone: +55 (47) 3030-2218
Endereço: Al. Rolf Colin, 138 — América, Joinville – SC, 89204-070`,
  },
}

export function buildWaLink(whatsapp: SiteContent['whatsapp'], message?: string): string {
  const base = `https://wa.me/${whatsapp.number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}
