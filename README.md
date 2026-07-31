# Portfólio — Davi Lima Rodrigues

Site de portfólio pessoal construído com React + Vite + Tailwind CSS + Framer Motion.

## Rodando localmente

```bash
npm install
npm run dev
```

Abra http://localhost:5173

## Build de produção

```bash
npm run build
npm run preview
```

## Antes de publicar, ajuste:

1. **`src/data/content.js`** — todo o conteúdo do site (resumo, projetos, experiência,
   formação, certificados) está aqui. Os períodos marcados com `AAAA` são placeholders:
   troque pelas datas reais da sua experiência de trabalho.
2. **Links dos projetos** — em `content.js`, preencha `github` e `demo` de cada projeto
   com os links reais dos repositórios/deploys.
3. **Currículo em PDF** — coloque seu arquivo em `public/cv-davi-lima-rodrigues.pdf`
   (o botão "Download CV" já aponta para esse caminho).
4. **Formulário de contato (EmailJS)** — crie uma conta gratuita em https://www.emailjs.com,
   crie um serviço e um template, então crie um arquivo `.env` na raiz do projeto:

   ```
   VITE_EMAILJS_SERVICE_ID=seu_service_id
   VITE_EMAILJS_TEMPLATE_ID=seu_template_id
   VITE_EMAILJS_PUBLIC_KEY=sua_public_key
   ```
5. **Imagem Open Graph** — adicione `public/og-image.png` (1200x630px) para preview
   ao compartilhar o link nas redes sociais.
6. **Foto de perfil** — a seção "Sobre" usa um ícone como placeholder; substitua pelo
   componente de imagem em `src/components/About.jsx` se quiser usar uma foto real.

## Deploy na Vercel

```bash
npm i -g vercel
vercel
```

Ou conecte o repositório do GitHub diretamente pelo painel da Vercel — o framework
Vite é detectado automaticamente.

## Stack

React 18 · Vite · Tailwind CSS · Framer Motion · Lucide React · React Router DOM ·
React Intersection Observer · React CountUp · EmailJS
