// Edite este arquivo para atualizar as informações do site.
// Datas marcadas com "AAAA" são placeholders — troque pelos períodos reais.

import { link } from "framer-motion/client"

export const profile = {
  name: 'Davi Lima Rodrigues',
  role: 'Analista de Sistemas Júnior | Desenvolvedor Full Stack',
  typingTexts: [
    'Desenvolvedor Full Stack',
    'Criador de Soluções Web',
    'Estudante de Cibersegurança',
    'Freelancer',
  ],
  summary:
    'Desenvolvedor full stack júnior com formação técnica em Análise e Desenvolvimento de Sistemas. Construo aplicações web completas — do banco de dados à interface — com foco em código limpo, segurança e experiência do usuário. Já migrei sistemas inteiros de planilhas para bancos de dados relacionais, implementei autenticação segura do zero e entreguei projetos em produção. Atualmente aprofundando conhecimentos em cibersegurança e boas práticas de DevSecOps.',
  links: {
    github: 'https://github.com/davirrodrigues21-ship-it',
    linkedin: 'https://www.linkedin.com/in/davi-lima-rodrigues-48a56436a',
    email: 'davirrodrigues21@gmail.com',
    whatsapp: 'https://wa.me/558193101547',
  },
  location: 'Pernambuco, Brasil',
}

export const stats = [
  { label: 'Projetos Desenvolvidos', value: 5, suffix: '+' },
  { label: 'Tecnologias', value: 15, suffix: '+' },
  { label: 'Cursos Concluídos', value: 4, suffix: '+' },
  { label: 'Anos de Estudo', value: 3, suffix: '+' },
]

export const skills = [
  {
    title: 'Frontend',
    items: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS'],
  },
  {
    title: 'Backend',
    items: ['Node.js', 'Express', 'APIs REST', 'NestJS', 'JWT / Autenticação'],
  },
  {
    title: 'Dados',
    items: ['PostgreSQL', 'Supabase', 'SQL', 'Excel/ExcelJS'],
  },
  {
    title: 'Ferramentas & Práticas',
    items: ['Git', 'GitHub', 'VS Code', 'Vercel', 'Render'],
  },
  {
    title: 'Outros',
    items: [
      'Análise de Sistemas',
      'Levantamento de Requisitos',
      'Segurança da Informação',
      'Resolução de Problemas',
    ],
  },
]

export const projects = [
  {
    title: 'Sistema de Gestão de Escalas de Serviço',
    description:
      'Sistema full stack para gerenciar escalas de serviço voluntário em múltiplos locais e turnos, com geração de PDF replicando o layout em papel usado anteriormente. Migrado de planilhas Excel para PostgreSQL via Supabase, com deduplicação de dados e deploy na Render.',
    technologies: ['Node.js', 'Express', 'React', 'Tailwind CSS', 'PDFKit', 'Supabase', 'JWT'],
    github: 'https://github.com/davirrodrigues21-ship-it/projeto.carrinho-supabase',
    demo: 'https://projeto-carrinho-supabase.onrender.com'
  },
  
  {
    title: 'Portal para Clínica Veterinária',
    description:
      'Portal web para clínica veterinária, atualmente em produção, cobrindo cadastro de pacientes, agendamento e organização de informações da clínica.',
    technologies: ['React', 'Node.js', 'PostgreSQL'],
    github: '',
    demo: 'https://consultorio-petmais.com.br/',
  },
  {
    title: 'RD Suplementos',
    description:
      'Plataforma de e-commerce evoluída em etapas: começou como loja com painel administrativo e integração via WhatsApp, e cresceu até um sistema SaaS/ERP com autenticação JWT, 2FA, auditoria, filas com Redis, armazenamento em S3 e pipeline DevSecOps orientado às boas práticas do OWASP Top 10.',
    technologies: ['Next.js', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Docker', 'Kubernetes'],
    github: '',
    demo: '',
  },
  
]

export const experience = [
  {
    period: '2026 — Atual',
    role: 'Desenvolvedor Web Freelancer',
    company: 'Projetos independentes',
    description:
      'Desenvolvimento de sistemas web sob demanda, incluindo migração de dados, autenticação segura e deploy em produção para clientes e projetos pessoais.',
  },
  {
    period: '2024 — 2026',
    role: 'Atendimento ao Cliente',
    company: 'Empresa anterior',
    description:
      'Experiência em atendimento ao cliente, desenvolvendo comunicação clara, resolução de problemas sob pressão e atenção ao usuário final — habilidades aplicadas hoje em contextos de suporte de TI.',
  },
]

export const education = [
  {
    period: 'Concluído - 2023',
    degree: 'Técnico em Análise e Desenvolvimento de Sistemas',
    institution: 'ETE Ginásio Pernambucano',
  },
]

export const certificates = [
  { title: 'Lógica de Programação em C', issuer: 'SENAI EAD' },
  { title: 'Fundamentos de Administração (PODC, ERP)', issuer: 'Curso Técnico' },
  { title: 'Desenvolvimento Full Stack', issuer: 'Estudo autodidata / cursos online' },
  { title: 'Analista de Cibersegurança Junior', issuer: 'Em andamento' },
  { title: 'Segurança cibernética do Google - cousera', issuer: 'Em andamento' },
  { title: 'suporte de TI - cousera', issuer: 'Em andamento' },
  { title: 'Bootcamp Bradesco - GenAI, Dados & Cyber - DIO', issuer: 'Em andamento' },


]
