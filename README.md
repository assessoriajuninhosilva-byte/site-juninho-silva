# Marketing by Juninho Silva — Site institucional

Site institucional independente da marca **Marketing by Juninho Silva**.  
Objetivo: apresentar o trabalho, transmitir autoridade e profissionalismo, expor o portfólio e converter visitantes em potenciais clientes.

> Este projeto é **separado** do sistema interno de gestão da agência. A integração com o sistema interno é feita apenas por link externo (botão “Já sou cliente”).

## Stack

- [Next.js](https://nextjs.org/) (App Router) + TypeScript
- CSS próprio (sem dependência de UI kit), com suporte a **modo claro/escuro**
- Fonte da interface: **Century Gothic** (com fallbacks do sistema)
- [Supabase](https://supabase.com/) (projeto separado) para portfólio e mensagens de contato

## Como rodar

1. Instale as dependências:

```bash
npm install
```

2. Rode em desenvolvimento:

```bash
npm run dev
```

Acesse http://localhost:3000.

### Build de produção

```bash
npm run build
npm run start
```

## Configuração (centralizada)

As configurações da marca ficam em `src/lib/site.ts`:

- Nome, descrição e URL do site
- WhatsApp (número e link)
- **URL do portal do cliente** (sistema interno)
- Links de redes sociais (Instagram/e-mail, quando houver)
- Itens de navegação e categorias do portfólio
- Lista de projetos de Identidade Visual (links do Canva)

### Portal do cliente (“Já sou cliente”)

O botão aponta para o sistema interno. Por padrão está configurado para:

`https://marketing-by-juninho-silva.vercel.app/login`

Para alterar sem mexer no código, crie um `.env.local` (ou configure na Vercel) com:

```env
NEXT_PUBLIC_CLIENT_PORTAL_URL=https://seu-endereco-de-login
```

Veja o exemplo em `.env.example`.

## Estrutura de páginas

- `/` — Página inicial
- `/quem-sou-eu` — Apresentação pessoal
- `/portfolio` — Visão geral do portfólio
- `/portfolio/identidades-visuais` — Projetos de identidade (links Canva)
- `/portfolio/logos` — Galeria de logos
- `/portfolio/videos` — Galeria de vídeos
- `/portfolio/posts` — Galeria de posts
- `/contato` — Contato (WhatsApp)

## Como atualizar o portfólio

A estrutura foi preparada para adicionar materiais sem reconstruir o site.

### Pelo Supabase (recomendado)
O site lê o portfólio da tabela `portfolio_items` (projeto Supabase **separado** do sistema interno).

Campos principais:
- `category`: `identidades-visuais` | `logos` | `videos` | `posts`
- `title`: nome exibido
- `description`: texto opcional
- `image_url`: URL da imagem (logos/posts). Pode ser URL pública do Storage (`portfolio`) ou externa
- `video_url`: URL do arquivo de vídeo (mp4/webm)
- `embed_url`: link de incorporação (Canva/YouTube/Vimeo)
- `external_url`: link para abrir em nova aba
- `sort_order`: ordem de exibição (menor primeiro)
- `published`: `true` para aparecer no site

**Storage:** bucket público `portfolio` (para subir imagens/vídeos pelo painel do Supabase e usar a URL pública no `image_url`/`video_url`).

### Fallback local (opcional)
Se o Supabase não estiver configurado ou não houver itens na categoria, o site usa o fallback:
- **Identidades visuais:** lista em `src/lib/site.ts` (`identityProjects`)
- **Logos:** arquivos em `public/portfolio/logos/`
- **Posts:** arquivos em `public/portfolio/posts/`
- **Vídeos:** arquivos em `public/portfolio/videos/` ou lista `externalVideos` em `src/app/portfolio/videos/page.tsx`

## Identidade visual (importante)

- Cores: `#055384` (azul), `#FFFFFF` (branco), `#000000` (preto), `#e3f4ff` (fundo claro), `#093049` (fundo escuro).
- A **logomarca** é usada somente a partir dos arquivos originais em `public/images/`:
  - `logo-original.png` (modo claro)
  - `logo-branca.png` (modo escuro)
- **Não** recriar a logo com texto, nem alterar proporções/cores/espaçamento.

## Estrutura de pastas (resumo)

```
src/
  app/                 # páginas (App Router)
  components/          # Header, Footer, Logo, Theme, Reveal
  lib/site.ts          # configurações centralizadas (marca/links/portfólio)
public/
  images/              # logos oficiais
  portfolio/           # logos / posts / videos (conteúdo do portfólio)
```

## Observações

- O site não inventa projetos, depoimentos ou números. Onde não há material, exibe um estado vazio elegante.
- O aviso de direitos autorais das marcas aparece na página de Logos, conforme solicitado.
