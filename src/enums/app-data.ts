import { EducationSection } from "../interfaces/education.interface";
import { ExternalSite } from "../interfaces/external-site.interface";
import { ProjectSection } from "../interfaces/project.interface";
import { SkillSection } from "../interfaces/skill-section.interface";
import { ExperienceSection } from "../interfaces/work-experience.interface";

// Social media links
export const SocialMediaLinks: ExternalSite[] = [
  {
    name: "GitHub",
    link: "https://github.com/billygrahan",
    simpleIconName: "GitHub",
    backgroundColor: "#181717",
  },
  {
    name: "LinkedIn",
    link: "https://linkedin.com/in/billy-grahan",
    simpleIconName: "LinkedIn",
    backgroundColor: "#0066c8",
  },
  {
    name: "Gmail",
    link: "mailto:billygrahan09@outlook.com",
    simpleIconName: "Gmail",
    backgroundColor: "#EA4335",
  }
];

// Skills: Fullstack & Backend Development
export const FullstackSkills: ExternalSite[] = [
  { name: "C#", link: "https://learn.microsoft.com/en-us/dotnet/csharp/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/csharp.svg", backgroundColor: "#239120" },
  { name: ".NET", link: "https://dotnet.microsoft.com/", simpleIconName: "https://cdn.simpleicons.org/dotnet?logoColor=white", backgroundColor: "#512BD4" },
  { name: "TypeScript", link: "https://www.typescriptlang.org/", simpleIconName: "https://cdn.simpleicons.org/typescript?logoColor=white", backgroundColor: "#3178C6" },
  { name: "JavaScript", link: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", simpleIconName: "JavaScript", backgroundColor: "#F7DF1E" },
  { name: "NodeJS", link: "https://nodejs.org/", simpleIconName: "Node.js", backgroundColor: "#339933" },
  { name: "NextJS", link: "https://nextjs.org/", simpleIconName: "https://cdn.simpleicons.org/nextdotjs?logoColor=white", backgroundColor: "#000000" },
  { name: "React", link: "https://react.dev/", simpleIconName: "https://cdn.simpleicons.org/react?logoColor=white", backgroundColor: "#61DAFB" },
  { name: "Angular", link: "https://angular.dev/", simpleIconName: "Angular", backgroundColor: "#DD0031" },
  { name: "MongoDB", link: "https://www.mongodb.com/", simpleIconName: "MongoDB", backgroundColor: "#47A248" },
  { name: "SQL Server", link: "https://www.microsoft.com/sql-server", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoftsqlserver.svg", backgroundColor: "#CC2927" },
  { name: "MySQL", link: "https://www.mysql.com/", simpleIconName: "https://cdn.simpleicons.org/mysql?logoColor=white", backgroundColor: "#4479A1" },
  { name: "PostgreSQL", link: "https://www.postgresql.org/", simpleIconName: "PostgreSQL", backgroundColor: "#4169E1" }
];

export const FullstackSection: SkillSection = {
  sectionTitle: "Fullstack & Back-End Development",
  imagePath: "assets/images/Fullstack.png",
  skillLinks: FullstackSkills,
  skillsList: [
    "Desenvolvimento de aplicações robustas com C# e .NET Core utilizando Clean Architecture e Domain-Driven Design (DDD).",
    "Criação e manutenção de APIs RESTful estruturadas, escaláveis e seguras seguindo padrões da indústria.",
    "Construção de interfaces de usuário reativas, interativas e totalmente responsivas com React, Next.js (App Router) e Angular.",
    "Integração robusta com bancos de dados relacionais de alta consistência (SQL Server, MySQL, PostgreSQL) e NoSQL (MongoDB)."
  ]
};

// Skills: Cloud Infra-Architecture
export const CloudSkills: ExternalSite[] = [
  { name: "AWS", link: "https://aws.amazon.com/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazonaws.svg", backgroundColor: "#FF9900" },
  { name: "DynamoDB", link: "https://aws.amazon.com/dynamodb/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazondynamodb.svg", backgroundColor: "#4053D6" },
  { name: "S3", link: "https://aws.amazon.com/s3/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/amazons3.svg", backgroundColor: "#569A3F" },
  { name: "Lambda", link: "https://aws.amazon.com/lambda/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/awslambda.svg", backgroundColor: "#FF9900" },
  { name: "Docker", link: "https://www.docker.com/", simpleIconName: "Docker", backgroundColor: "#2496ED" },
  { name: "Git", link: "https://git-scm.com/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/git.svg", backgroundColor: "#F05032" }
];

export const CloudSection: SkillSection = {
  sectionTitle: "Cloud & Infrastructure",
  imagePath: "assets/images/AWS.jpg",
  skillLinks: CloudSkills,
  skillsList: [
    "Experiência prática no desenho e implantação de arquiteturas serverless seguras de alto desempenho e baixo custo na AWS.",
    "Automação e versionamento completo de ambientes físicos de nuvem via Infraestrutura como Código (IaC) com AWS CDK (TypeScript).",
    "Gerenciamento e controle de versão de código com Git, integrado com boas práticas de CI/CD e conteinerização básica com Docker."
  ]
};

// Skills: Administration & Project Management
export const AdminSkills: ExternalSite[] = [
  { name: "Scrum", link: "https://www.scrum.org/", simpleIconName: "https://cdn.simpleicons.org/scrumalliance?logoColor=white", backgroundColor: "#023047" },
  { name: "Kanban", link: "https://www.digite.com/kanban/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/trello.svg", backgroundColor: "#FFB703" },
  { name: "Office 365", link: "https://www.office.com/", simpleIconName: "https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/microsoftoffice.svg", backgroundColor: "#D83B01" }
];

export const AdminSection: SkillSection = {
  sectionTitle: "Gestão, Ágil & Administração",
  imagePath: "assets/images/Gestao.jpg",
  skillLinks: AdminSkills,
  skillsList: [
    "Aplicação prática de metodologias ágeis (Scrum e Kanban) no desenvolvimento de software e liderança técnica de times.",
    "Fundamentos consolidados de administração de empresas, processos operacionais, liderança de equipes e comunicação institucional.",
    "Excelente capacidade de interlocução técnica e atendimento ao usuário (helpdesk), convertendo regras de negócio complexas em requisitos de software."
  ]
};

// Projects: Personal and Academic Portfolio
export const PersonalProjects: ProjectSection = {
  sectionTitle: "Meus Projetos",
  sectionSubtitle: "🚀 Soluções inovadoras, arquiteturas modernas e sistemas de impacto real desenvolvidos de ponta a ponta.",
  entities: [
    {
      title: "WinToLin — Extensor de Tela Multiplataforma via Rede Local",
      coverImagePath: "assets/projects-images/wintolin-extender.png", 
      githubLink: "https://github.com/billygrahan/Tela_Extendida_Dotnet", 
      description: "🖥️ Solução de engenharia de software multiplataforma em C# e .NET projetada para estender a área de trabalho de um host Windows para uma tela cliente Linux (Ubuntu) através de rede local (LAN). O sistema captura e codifica frames de imagem em tempo real no ambiente Windows utilizando APIs de baixo nível do sistema operacional, transmitindo os dados de vídeo e eventos de input de forma eficiente via sockets TCP/UDP para renderização e sincronização fluida no cliente Linux.",
      techStack: ["C#", ".NET 10", "TCP/UDP Sockets", "Windows API", "Multithreading"],
      year: 2026,
    },
    {
      title: "Contador de Acessos Serverless na AWS",
      coverImagePath: "assets/images/Contador_AWS.png",
      githubLink: "https://github.com/billygrahan/Contador_Acessos_AWS",
      description: "☁️ Arquitetura de infraestrutura 100% serverless projetada para contabilizar visitas de páginas estáticas em tempo real com custo operacional mínimo. Utiliza DynamoDB com incrementos atômicos nativos para evitar condições de corrida (race conditions) e possui todo o provisionamento automatizado via Infraestrutura como Código (IaC).",
      techStack: ["AWS CDK", "TypeScript", "AWS Lambda", "Amazon DynamoDB", "Amazon S3", "Amazon API Gateway", "React 19"],
      year: 2026
    },
    {
      title: "E-Commerce Centro de Artesanato de Russas",
      coverImagePath: "assets/images/Artesanato2.png",
      githubLink: "https://centroartesanatorussas.netlify.app/",
      description: "🛍️ Plataforma completa de comércio eletrônico e painel administrativo integrado (backoffice) para impulsionar a inclusão digital e econômica de artesãos locais. Inclui processamento seguro de pagamentos com InfinitePay, otimização automática de imagens em CDN externa via API do Cloudinary e controle transacional de estoque em tempo real.",
      techStack: ["Next.js 14", "React", "TypeScript", "Node.js", "MongoDB", "Cloudinary API", "InfinitePay"],
      year: 2025
    },
    {
      title: "Municipath — Otimizador de Rotas de Ativos Públicos",
      coverImagePath: "assets/projects-images/MunicPath.png", 
      githubLink: "https://municipathrouth.netlify.app/", 
      description: "🏛️ Plataforma web inteligente projetada para auxiliar gestores municipais na otimização logística de rotas de manutenção de ativos urbanos (escolas, postos de saúde, praças) [2]. Resolve o clássico Problema do Caixeiro Viajante (TSP) por meio de um algoritmo de meta-heurística baseado em Seleção por Roleta, calculando trajetórias de tráfego reais via API com cache de consultas integrado [3, 4].",
      techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Leaflet", "OpenRouteService API"],
      year: 2025,
    }
    // {
    //   title: "Plataforma White Label Open Banking (OSB)",
    //   coverImagePath: "assets/projects/white-label-banking.png",
    //   githubLink: "https://github.com/billygrahan",
    //   description: "🏦 Projeto focado na construção de uma plataforma de White Label Open Banking para promover a inclusão financeira e o capital humano no Nordeste do Brasil. Atuação no desenvolvimento das APIs de retaguarda e modelagem relacional segura.",
    //   techStack: [".NET", "C#", "MySQL", "SQL Server", "JWT Authentication", "Bearer Token"],
    //   year: 2024
    // }
  ]
};

// Work Experience
export const JobExperience: ExperienceSection = {
  experienceSectionTitle: "Experiência Profissional",
  experiences: [
    {
      orgName: "UFC-Russas (Ação de Extensão TOP)",
      orgLink: "https://russas.ufc.br/",
      orgLogoPath: "assets/images/TOP_Logo1.png",
      positions: [
        {
          positionName: "Tech Lead & Full Stack Developer",
          duration: "2025 - 2026",
          location: "Russas, CE",
          locationType: "On-Site",
          jobType: "Contract / Voluntário",
          workPoints: [
            "Liderança técnica e coordenação de um time de desenvolvimento no projeto completo do e-commerce do Centro de Artesanato de Russas.",
            "Desenvolvimento ponta a ponta do ecossistema utilizando Next.js 14, Node.js e banco de dados MongoDB.",
            "Integração com API externa do Cloudinary para hospedar mídias em CDN externa de forma automática, acelerando drasticamente o tempo de carregamento de imagens no site.",
            "Desenvolvimento de controle transacional e atômico de estoque no MongoDB para evitar vendas duplicadas integrado ao checkout financeiro.",
            "Integração do fluxo transacional com a API de gateway de pagamentos da InfinitePay.",
            "Aplicação prática de rituais e cerimônias ágeis como Scrum e Kanban junto à equipe de desenvolvimento."
          ]
        }
      ]
    },
    {
      orgName: "ED Soluções em Tecnologia da Informação",
      orgLink: "https://iuul.com.br/",
      orgLogoPath: "assets/images/IUUL.png",
      positions: [
        {
          positionName: "Resident Software Engineer / Desenvolvedor Back-End .NET",
          duration: "Dez 2024 - 2025",
          location: "Remoto",
          locationType: "Remote",
          jobType: "Full-time",
          workPoints: [
            "Atuação ativa no desenvolvimento e sustentação de APIs RESTful robustas em C# dentro do ecossistema .NET Core.",
            "Emprego sistemático de arquiteturas limpas e escaláveis como Clean Architecture e Domain-Driven Design (DDD).",
            "Criação e otimização de endpoints de APIs seguindo boas práticas de desenvolvimento seguro e padronizado.",
            "Desenvolvimento e execução de testes de software unitários e de integração para garantir alto nível de confiabilidade do código.",
            "Gerenciamento de conexões seguras e otimização de consultas em múltiplos bancos de dados relacionais (SQL Server, MySQL)."
          ]
        }
      ]
    },
    {
      orgName: "UFC-Russas (Projeto OSB)",
      orgLink: "https://russas.ufc.br/",
      orgLogoPath: "assets/images/UFC_RUSSAS.png",
      positions: [
        {
          positionName: "Desenvolvedor Back-End .NET",
          duration: "2024",
          location: "Russas, CE",
          locationType: "On-Site",
          jobType: "Contract / Voluntário",
          workPoints: [
            "Desenvolvimento do backend de uma plataforma segura de White Label Open Banking voltada à democratização e inclusão financeira regional.",
            "Modelagem, estruturação e integração com bancos de dados relacionais críticos, incluindo SQL Server e MySQL.",
            "Implementação de fluxos robustos de autenticação e controle de sessões administrativas utilizando Bearer Token e JSON Web Tokens (JWT)."
          ]
        }
      ]
    }
  ]
};

// Volunteer Work & Community Involvement
export const CommunityInvolvement: ProjectSection = {
  sectionTitle: "Atividades Voluntárias & Comunidade",
  sectionSubtitle: "🤝 Dedicação e impacto social conectando tecnologia, docência e liderança de jovens.",
  entities: [
    {
      title: "Monitor de Projeto e Análise de Algoritmos",
      coverImagePath: "assets/images/PAA.png",
      githubLink: "https://github.com/billygrahan",
      description: "🎓 Monitor voluntário de apoio didático acadêmico na Universidade Federal do Ceará (UFC). Apoio contínuo aos alunos da graduação na simplificação de tópicos complexos, incluindo análise assintótica, algoritmos gulosos, programação dinâmica e estruturas de dados avançadas.",
      techStack: ["Didática", "Algoritmos", "C++", "Estruturas de Dados"],
      year: 2025
    },
    {
      title: "Instrutor e Líder Voluntário de Jovens",
      coverImagePath: "assets/projects/desbravadores.png",
      githubLink: "https://github.com/billygrahan",
      description: "🧗 Liderança ativa e instrução pedagógica no Clube de Desbravadores para turmas de adolescentes de 10 a 16 anos. Atuação no planejamento de cronogramas de instrução adaptados, coordenação de atividades práticas de sobrevivência ao ar livre, primeiros socorros, cidadania e fomento de inteligência socioemocional e trabalho em equipe por 3 anos consecutivos.",
      techStack: ["Liderança", "Oratória", "Pedagogia", "Resolução de Conflitos"],
      year: 2021
    }
    
  ]
};

// Achievements
export const AchievementInvolvement: ProjectSection = {
  sectionTitle: "Conquistas e Certificações",
  sectionSubtitle: "🏆 Credenciais e marcos que atestam a constante busca por excelência técnica.",
  entities: [
    {
      title: "AWS Certified Cloud Practitioner",
      coverImagePath: "assets/achievement-images/Cloud-Practitioner.png",
      liveLink: "https://www.credly.com/badges/056377f7-51f5-45f7-8fa8-fd702868db72/public_url",
      description: "☁️ Credencial oficial da Amazon Web Services que valida o entendimento abrangente da infraestrutura global da AWS, conceitos fundamentais de nuvem, segurança, faturamento e serviços essenciais.",
      techStack: ["AWS Cloud", "Nuvem", "Segurança", "Infraestrutura"],
      year: 2026
    },
    {
      title: "AWS re/Start Graduate Badge",
      coverImagePath: "assets/achievement-images/Re-start.png",
      liveLink: "https://www.credly.com/badges/2774d449-3692-4c6b-812a-b43fc6c1369b/public_url",
      description: "🎓 Selo oficial concedido pela conclusão bem-sucedida do programa intensivo de capacitação prática da AWS voltado a fundamentos de sistemas operacionais, redes, bancos de dados e serviços AWS.",
      techStack: ["Linux", "Redes", "Bancos de Dados", "AWS"],
      year: 2026
    },
    {
      title: "Certificado de Residência em Engenharia de Software .NET",
      coverImagePath: "assets/achievement-images/residência-net.png",
      description: "🚀 Certificado de especialização concedido pela IUUL após a conclusão do intensivo e prático Programa de Residência focado no desenvolvimento corporativo em C# e no ecossistema de microsserviços do .NET Core.",
      techStack: [".NET Core", "C#", "OOP", "APIs REST"],
      year: 2025
    }
  ]
};

// Education Section
export const BachelorsDegree: EducationSection = {
  degreeName: "Bacharelado em Ciência da Computação",
  majorName: "Ciência da Computação",
  duration: "2021 - 2026",
  universityName: "Universidade Federal do Ceará (UFC)",
  campusName: "Campus Russas",
  logoImagePath: "assets/images/Universidade-Federal-do-Ceara.webp",
  websiteLink: "https://www.ufc.br/",
  studyPoints: [
    "Sólido embasamento em teoria da computação, lógica matemática, estruturas de dados abstratas e complexidade de algoritmos.",
    "Formação aplicada com forte viés prático através do desenvolvimento de projetos de extensão integrados à comunidade, com foco em inclusão digital.",
    "Aprofundamento em tópicos modernos de infraestrutura incluindo Redes de Computadores, Arquitetura de Nuvem, Engenharia de Software e Banco de Dados."
  ]
};

export const AdminDegree: EducationSection = {
  degreeName: "Técnico em Administração",
  majorName: "Administração de Empresas",
  duration: "2018 - 2020",
  universityName: "EEEP Professor César Campelo",
  campusName: "César Campelo",
  logoImagePath: "assets/images/EEEP-Professor-César-Campelo.jpg",
  websiteLink: "https://www.facebook.com/eeepccampelo/",
  studyPoints: [
    "Estudo aprofundado sobre processos organizacionais, contabilidade, gestão de recursos humanos e liderança empresarial.",
    "Formação técnica pautada no desenvolvimento de inteligência socioemocional, etiqueta corporativa, negociação e apresentação executiva."
  ]
};

// Global App Configuration
export const AppConfig = {
  loaderSplashAnimation: true,
  name: "Billy Grahan Alves Rodrigues",
  emailId: "billygrahan09@outlook.com",
  professionalTitle: "Web (.NET & Node.js) / Cloud Developer",
  professionalSummary: "Desenvolvedor de software com foco em back-end .NET, aplicações web modernas e arquiteturas cloud na AWS.",
  portfolioRepository: "https://github.com/billygrahan",
  socialMedia: SocialMediaLinks,
  aboutMe: [
    FullstackSection,
    CloudSection,
    AdminSection,
  ],

  projectsPageTitle: "Meus Projetos",
  projectsPageDescription: "Soluções inovadoras, arquiteturas modernas e sistemas de impacto real desenvolvidos de ponta a ponta.",
  projectSections: [
    PersonalProjects,
  ],

  experiencePageTitle: "Experiência Profissional",
  experiencePageDescription: "Minha trajetória em desenvolvimento de software, liderança técnica e projetos de impacto social.",
  experienceSections: [
    JobExperience,
  ],

  educationPageTitle: "Formação Acadêmica",
  educationPageDescription: "Formação em tecnologia, computação e administração, com aprendizado contínuo.",
  educationSections: [
    BachelorsDegree,
    AdminDegree,
  ],

  achievementsPageTitle: "Conquistas e Certificações",
  achievementsPageDescription: "Credenciais e marcos que representam minha evolução técnica e profissional.",
  achievementsSections: [
    AchievementInvolvement,
    CommunityInvolvement,
  ],
};