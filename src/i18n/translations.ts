// All user-facing copy, per language. Arrays follow the order of the matching
// lists in data/content.ts (services, projects, process steps, stack groups).

export type Lang = "pt" | "en";

/** A heading with one highlighted (gradient) fragment in the middle. */
type Highlight = { before: string; highlight: string; after?: string };

const pt = {
  meta: {
    htmlLang: "pt-BR",
    title: "Caio Lopes — Sites e Plataformas Web",
    description:
      "Caio Lopes — Desenvolvedor full-stack. Crio sites, landing pages, e-commerces e plataformas web rápidas, modernas e feitas para gerar resultado.",
  },
  langSwitch: { label: "Mudar idioma", pt: "Português", en: "English" },
  nav: {
    inicio: "Início",
    sobre: "Sobre",
    servicos: "Serviços",
    projetos: "Projetos",
    processo: "Processo",
    contato: "Contato",
    main: "Navegação principal",
    footer: "Rodapé",
    home: "Caio Lopes — início",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    backToTop: "Voltar ao topo",
  },
  cta: {
    quote: "Solicitar orçamento",
    quoteMessage: "Olá Caio! Vim pelo seu portfólio e quero um orçamento.",
  },
  hero: {
    badge: "Disponível para novos projetos",
    title: { before: "Sites e plataformas web que", highlight: "geram resultado", after: "para o seu negócio." } as Highlight,
    leadBefore: "Sou",
    leadAfter:
      ", desenvolvedor full-stack. Transformo ideias em sites, e-commerces e sistemas rápidos, modernos e prontos para escalar — do design ao deploy.",
    seeProjects: "Ver projetos",
    talk: "Vamos conversar",
    talkMessage: "Olá Caio! Vim pelo seu portfólio e gostaria de conversar sobre um projeto.",
    stack: "Tecnologias que uso",
    photoAlt: "Foto de Caio Lopes",
    years: "anos",
    experience: "de experiência",
    fullstackCaption: "front, back & mobile",
    code: { name: "projeto", lines: [["foco", "resultado"], ["código", "limpo"], ["entrega", "no prazo"]] as [string, string][] },
    scrollCue: "Rolar para Sobre",
  },
  about: {
    eyebrow: "Sobre mim",
    title: { before: "Tecnologia a serviço do", highlight: "seu negócio" } as Highlight,
    subtitle: "Mais do que escrever código, eu entrego soluções que resolvem problemas reais e trazem retorno.",
    hello: "Olá, eu sou o Caio",
    p1: [
      "Iniciei minha jornada em 2023 como desenvolvedor Front-end e consultor Zendesk, unindo a criação de soluções personalizadas — automações, gatilhos e configurações nativas — ao desenvolvimento de interfaces com ",
      "React",
      ". Com o tempo, me dediquei totalmente ao desenvolvimento, expandindo para ",
      "React Native",
      " e back-end com ",
      "Node.js",
      ".",
    ],
    p2: [
      "Hoje atuo na ",
      "BCR.CX",
      ", onde sou responsável pelo front-end de diversos produtos, com foco em aplicações que rodam dentro da Zendesk e integrações com APIs e fluxos de atendimento.",
    ],
    info: {
      role: "Atuação",
      roleValue: "Desenvolvedor Full-stack",
      location: "Localização",
      locationValue: "Brasil · Remoto",
      since: "Desenvolvendo desde",
      availability: "Disponibilidade",
      availabilityValue: "Aberto a projetos",
    },
    stackTitle: "Minha stack",
    stackText: "Ferramentas modernas para entregar produtos rápidos, seguros e fáceis de manter.",
    stackGroups: ["Front-end", "Back-end & dados", "Mobile, plataformas & ferramentas"],
  },
  services: {
    eyebrow: "Serviços",
    title: { before: "Como posso", highlight: "ajudar seu projeto" } as Highlight,
    subtitle:
      "Do primeiro site à plataforma completa: soluções sob medida, com código de qualidade e foco no que importa para o seu negócio.",
    items: [
      {
        title: "Sites & Landing Pages",
        description: "Páginas rápidas, responsivas e pensadas para converter visitantes em clientes.",
        bullets: ["Design moderno", "SEO técnico", "Alta performance"],
      },
      {
        title: "Plataformas Web & SaaS",
        description: "Sistemas sob medida com painel, autenticação, dashboards e regras de negócio.",
        bullets: ["Front + back-end", "Escalável", "Painel administrativo"],
      },
      {
        title: "E-commerce",
        description: "Lojas virtuais com catálogo, carrinho e checkout fluido do início ao fim.",
        bullets: ["Catálogo e carrinho", "Fluxo de compra", "Integrações"],
      },
      {
        title: "Integrações & Zendesk Apps",
        description: "Apps para Zendesk, automações e integrações com APIs para otimizar operações.",
        bullets: ["Zendesk Apps", "Help Centers", "APIs e automações"],
      },
      {
        title: "Design Systems",
        description: "Bibliotecas de componentes documentadas que mantêm seu produto consistente.",
        bullets: ["Design tokens", "Componentes", "Storybook"],
      },
      {
        title: "Evolução & Manutenção",
        description: "Melhorias contínuas, refatoração e otimização de performance de projetos existentes.",
        bullets: ["Refatoração", "Performance", "Suporte contínuo"],
      },
    ],
  },
  projects: {
    eyebrow: "Projetos selecionados",
    title: { before: "Trabalhos que estão", highlight: "no ar" } as Highlight,
    subtitle:
      "Plataformas SaaS, portais de atendimento, e-commerce, design system e páginas de vendas — projetos reais, usados por empresas e seus clientes todos os dias.",
    items: [
      {
        title: "Kliq — minha startup de software",
        category: "Startup · Fundador",
        description:
          "Startup de desenvolvimento de software que fundei: sistemas, sites, aplicativos e automações sob medida, com IA acelerando cada etapa do processo.",
      },
      {
        title: "Plataforma de mensageria",
        category: "Plataforma SaaS",
        description:
          "Envio em massa, automações e mensagens individuais via WhatsApp, SMS e e-mail, com histórico e controle.",
      },
      {
        title: "Gestão de tarefas",
        category: "Plataforma SaaS",
        description:
          "Plataforma integrada com Zendesk para supervisores de operações gerirem as tarefas do time de suporte e atendimento.",
      },
      {
        title: "Lumio — Design System",
        category: "Design System",
        description:
          "Design system criado do zero, com tokens de design, componentes reutilizáveis e documentação em Storybook.",
      },
      {
        title: "Página de vendas",
        category: "Landing Page",
        description:
          "Página de vendas para pequenos negócios, com antes e depois interativo, calculadora de retorno e contadores animados. Toda a conversão leva ao WhatsApp.",
        wordmark: { title: "Página de vendas", caption: "sites que vendem" },
      },
    ] as { title: string; category: string; description: string; wordmark?: { title: string; caption?: string } }[],
  },
  process: {
    eyebrow: "Como trabalho",
    title: { before: "Um processo", highlight: "claro e transparente" } as Highlight,
    subtitle: "Você acompanha cada etapa e sabe exatamente o que está sendo feito — sem surpresas no caminho.",
    items: [
      { title: "Descoberta", description: "Entendo seu negócio, público e objetivos do projeto." },
      { title: "Planejamento", description: "Defino escopo, arquitetura, tecnologias e cronograma." },
      { title: "Design", description: "Estruturo layout e interface com foco em experiência e conversão." },
      { title: "Desenvolvimento", description: "Código limpo, escalável e com entregas parciais para validação." },
      { title: "Testes", description: "Revisão de bugs, performance e compatibilidade entre dispositivos." },
      { title: "Entrega", description: "Publicação em produção e suporte para evoluir o projeto." },
    ],
  },
  contact: {
    eyebrow: "Vamos trabalhar juntos",
    title: { before: "Tem um projeto em mente?", highlight: "Vamos tirá-lo do papel." } as Highlight,
    text: "Conte um pouco sobre sua ideia e eu retorno com uma proposta. Respondo normalmente no mesmo dia.",
    name: "Seu nome",
    namePlaceholder: "Como posso te chamar?",
    company: "Empresa",
    companyPlaceholder: "Opcional",
    type: "Tipo de projeto",
    types: [
      "Site institucional / Landing page",
      "Plataforma web / SaaS",
      "E-commerce",
      "Integração / Zendesk App",
      "Design System",
      "Outro",
    ],
    message: "Sobre o projeto",
    messagePlaceholder: "Descreva sua ideia, objetivos e prazo desejado...",
    submit: "Enviar mensagem",
    note: "Sua mensagem será aberta no WhatsApp, pronta para enviar.",
    compose: (name: string, company: string, type: string, message: string) =>
      [
        `Olá Caio! Me chamo ${name}${company ? `, da ${company}` : ""}.`,
        `Tenho interesse em: ${type}.`,
        "",
        message,
      ].join("\n"),
  },
  footer: { rights: "Todos os direitos reservados." },
};

export type Dict = typeof pt;

const en: Dict = {
  meta: {
    htmlLang: "en",
    title: "Caio Lopes — Websites & Web Platforms",
    description:
      "Caio Lopes — Full-stack developer. I build fast, modern websites, landing pages, e-commerce stores and web platforms designed to drive results.",
  },
  langSwitch: { label: "Change language", pt: "Português", en: "English" },
  nav: {
    inicio: "Home",
    sobre: "About",
    servicos: "Services",
    projetos: "Projects",
    processo: "Process",
    contato: "Contact",
    main: "Main navigation",
    footer: "Footer",
    home: "Caio Lopes — home",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "Back to top",
  },
  cta: {
    quote: "Get a quote",
    quoteMessage: "Hi Caio! I found your portfolio and I'd like a quote.",
  },
  hero: {
    badge: "Available for new projects",
    title: { before: "Websites and web platforms that", highlight: "drive results", after: "for your business." },
    leadBefore: "I'm",
    leadAfter:
      ", a full-stack developer. I turn ideas into fast, modern websites, e-commerce stores and systems ready to scale — from design to deploy.",
    seeProjects: "View projects",
    talk: "Let's talk",
    talkMessage: "Hi Caio! I found your portfolio and I'd like to talk about a project.",
    stack: "Technologies I use",
    photoAlt: "Photo of Caio Lopes",
    years: "years",
    experience: "of experience",
    fullstackCaption: "front, back & mobile",
    code: { name: "project", lines: [["focus", "results"], ["code", "clean"], ["delivery", "on time"]] },
    scrollCue: "Scroll to About",
  },
  about: {
    eyebrow: "About me",
    title: { before: "Technology working for", highlight: "your business" },
    subtitle: "More than writing code, I deliver solutions that solve real problems and bring a return.",
    hello: "Hi, I'm Caio",
    p1: [
      "I started my journey in 2023 as a Front-end developer and Zendesk consultant, combining custom solutions — automations, triggers and native configurations — with building interfaces in ",
      "React",
      ". Over time I went all-in on development, expanding into ",
      "React Native",
      " and back-end with ",
      "Node.js",
      ".",
    ],
    p2: [
      "Today I work at ",
      "BCR.CX",
      ", where I lead the front-end of several products, focused on apps that run inside Zendesk and integrations with APIs and support workflows.",
    ],
    info: {
      role: "Role",
      roleValue: "Full-stack Developer",
      location: "Location",
      locationValue: "Brazil · Remote",
      since: "Coding since",
      availability: "Availability",
      availabilityValue: "Open to projects",
    },
    stackTitle: "My stack",
    stackText: "Modern tools to ship products that are fast, secure and easy to maintain.",
    stackGroups: ["Front-end", "Back-end & data", "Mobile, platforms & tools"],
  },
  services: {
    eyebrow: "Services",
    title: { before: "How I can", highlight: "help your project" },
    subtitle:
      "From your first website to a full platform: tailored solutions, quality code and a focus on what matters for your business.",
    items: [
      {
        title: "Websites & Landing Pages",
        description: "Fast, responsive pages designed to turn visitors into customers.",
        bullets: ["Modern design", "Technical SEO", "High performance"],
      },
      {
        title: "Web Platforms & SaaS",
        description: "Custom systems with admin panels, authentication, dashboards and business rules.",
        bullets: ["Front + back-end", "Scalable", "Admin dashboard"],
      },
      {
        title: "E-commerce",
        description: "Online stores with catalog, cart and a smooth checkout from start to finish.",
        bullets: ["Catalog & cart", "Purchase flow", "Integrations"],
      },
      {
        title: "Integrations & Zendesk Apps",
        description: "Zendesk apps, automations and API integrations to streamline operations.",
        bullets: ["Zendesk Apps", "Help Centers", "APIs & automations"],
      },
      {
        title: "Design Systems",
        description: "Documented component libraries that keep your product consistent.",
        bullets: ["Design tokens", "Components", "Storybook"],
      },
      {
        title: "Evolution & Maintenance",
        description: "Continuous improvements, refactoring and performance tuning for existing projects.",
        bullets: ["Refactoring", "Performance", "Ongoing support"],
      },
    ],
  },
  projects: {
    eyebrow: "Selected projects",
    title: { before: "Work that is", highlight: "live" },
    subtitle:
      "SaaS platforms, support portals, e-commerce, a design system and sales pages — real projects used by companies and their customers every day.",
    items: [
      {
        title: "Kliq — my software startup",
        category: "Startup · Founder",
        description:
          "A software development startup I founded: custom systems, websites, apps and automations, with AI speeding up every step of the process.",
      },
      {
        title: "Messaging platform",
        category: "SaaS Platform",
        description:
          "Bulk sending, automations and one-to-one messages via WhatsApp, SMS and email, with full history and control.",
      },
      {
        title: "Task management",
        category: "SaaS Platform",
        description:
          "A Zendesk-integrated platform that lets operations supervisors manage their support team's tasks.",
      },
      {
        title: "Lumio — Design System",
        category: "Design System",
        description:
          "A design system built from scratch, with design tokens, reusable components and Storybook documentation.",
      },
      {
        title: "Sales page",
        category: "Landing Page",
        description:
          "A sales page for small businesses, with an interactive before/after, ROI calculator and animated counters. Every conversion leads to WhatsApp.",
        wordmark: { title: "Sales page", caption: "sites that sell" },
      },
    ],
  },
  process: {
    eyebrow: "How I work",
    title: { before: "A", highlight: "clear and transparent", after: "process" },
    subtitle: "You follow every step and know exactly what's being done — no surprises along the way.",
    items: [
      { title: "Discovery", description: "I learn about your business, audience and project goals." },
      { title: "Planning", description: "I define scope, architecture, technologies and timeline." },
      { title: "Design", description: "I structure layout and interface with a focus on experience and conversion." },
      { title: "Development", description: "Clean, scalable code with incremental deliveries for review." },
      { title: "Testing", description: "Checking bugs, performance and compatibility across devices." },
      { title: "Launch", description: "Production release and support to keep the project evolving." },
    ],
  },
  contact: {
    eyebrow: "Let's work together",
    title: { before: "Have a project in mind?", highlight: "Let's make it happen." },
    text: "Tell me a bit about your idea and I'll get back to you with a proposal. I usually reply the same day.",
    name: "Your name",
    namePlaceholder: "What should I call you?",
    company: "Company",
    companyPlaceholder: "Optional",
    type: "Project type",
    types: [
      "Business website / Landing page",
      "Web platform / SaaS",
      "E-commerce",
      "Integration / Zendesk App",
      "Design System",
      "Other",
    ],
    message: "About the project",
    messagePlaceholder: "Describe your idea, goals and desired timeline...",
    submit: "Send message",
    note: "Your message will open in WhatsApp, ready to send.",
    compose: (name, company, type, message) =>
      [`Hi Caio! My name is ${name}${company ? `, from ${company}` : ""}.`, `I'm interested in: ${type}.`, "", message].join(
        "\n"
      ),
  },
  footer: { rights: "All rights reserved." },
};

export const DICTS: Record<Lang, Dict> = { pt, en };
