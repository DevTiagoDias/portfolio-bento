# Portfolio Bento

Portfólio pessoal desenvolvido em formato **Bento Grid** com Next.js, TypeScript e Tailwind CSS. O projeto centraliza meus trabalhos em automação, análise de dados, desenvolvimento web e a trilha de estudos em Engenharia de Agentes de IA, com foco em arquitetura modular, tema escuro e performance.

> **Demo ao vivo:** [portifoliotiagodias.vercel.app](https://portifoliotiagodias.vercel.app/)

## Funcionalidades

- **Layout Bento Grid responsivo:** Grade modular que se adapta de 4 colunas no desktop para 2 colunas no tablet e 1 coluna no mobile.
- **Efeito Spotlight interativo:** Brilho radial suave que acompanha o cursor sobre cada card (`BentoCard`).
- **Integração ao vivo com a API do GitHub:** Server Component com cache revalidado a cada hora (ISR), timeout de 5 segundos, suporte a `GITHUB_TOKEN` e fallback visual caso a API fique indisponível.
- **Projetos com layout adaptativo:** Grade que destaca automaticamente o projeto principal em largura total quando há número ímpar de projetos, com suporte a imagens de preview e links opcionais de repositório e demo.
- **Roadmap de Engenharia de Agentes de IA:** Acompanhamento visual de progresso por etapa (Base, Agentes com RAG, ML/Fine-Tuning e MLOps).
- **Ações rápidas e segurança:** Botão de copiar e-mail com feedback visual, página 404 customizada (`not-found.tsx`) e headers de segurança configurados no `next.config.ts`.

## Tecnologias

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Ícones:** [Lucide React](https://lucide.dev/) + SVGs modulares para ícones de marca

## Estrutura do projeto

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx               # Fontes, tema escuro e metadados (SEO)
│   ├── not-found.tsx            # Página 404 personalizada
│   └── page.tsx                 # Montagem principal do Bento Grid
├── components/
│   ├── bento/
│   │   ├── BentoCard.tsx        # Container base com efeito spotlight
│   │   ├── GithubCard.tsx       # Server Component com repositórios recentes
│   │   ├── ProfileCard.tsx      # Apresentação, links e cópia de e-mail
│   │   ├── ProjectCard.tsx      # Card reutilizável de projetos
│   │   ├── RoadmapCard.tsx      # Trilha de Engenharia de Agentes de IA
│   │   ├── StackCard.tsx        # Grade de tecnologias por categoria
│   │   └── TimelineCard.tsx     # Experiência profissional e formação
│   └── icons/
│       └── BrandIcons.tsx       # Ícones SVG (GitHub e LinkedIn)
├── data/
│   └── portfolio.ts             # Dados centralizados do portfólio
└── types/
    └── portfolio.ts             # Interfaces TypeScript
```

## Como executar localmente

1. Clone o repositório e instale as dependências:

```bash
git clone https://github.com/DevTiagoDias/portfolio-bento.git
cd portfolio-bento
npm install
```

2. *(Opcional, recomendado)* Crie um arquivo `.env.local` na raiz do projeto com um Personal Access Token (somente leitura) do GitHub para elevar o limite da API de 60 para 5.000 requisições/hora:

```env
GITHUB_TOKEN=seu_token_aqui
```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

Acesse `http://localhost:3000` no navegador.

4. Para validar o build de produção:

```bash
npm run build
npm start
```

## Personalização

Todo o conteúdo exibido na página (perfil, projetos, progresso do roadmap, trajetória e stack) está isolado em `src/data/portfolio.ts`, seguindo as interfaces de `src/types/portfolio.ts`. Para adicionar imagens de preview aos projetos, salve os arquivos em `public/projects/` e informe o caminho no campo `image` do respectivo projeto.

## Deploy

O projeto está preparado para deploy direto na [Vercel](https://vercel.com/):

1. Importe o repositório no painel da Vercel.
2. Em **Settings > Environment Variables**, adicione `GITHUB_TOKEN` (opcional, mas recomendado em produção).
3. Faça o deploy.

## Autor

Desenvolvido por **Tiago Dias** ([GitHub](https://github.com/DevTiagoDias)).