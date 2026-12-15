# Marga Muller Chocolats

Site de vendas da Marga Muller Chocolats — trufas, bombons, barras e caixas para presente.

## Tecnologias

- [Next.js 16](https://nextjs.org) (App Router, Cache Components, Turbopack)
- TypeScript
- Tailwind CSS v4
- PostgreSQL no [Supabase](https://supabase.com) + [Prisma 7](https://www.prisma.io)
- ESLint

## Como rodar

O projeto usa **pnpm** (versão fixada no campo `packageManager` do `package.json`).

```bash
npm install -g pnpm   # se ainda não tiver o pnpm
pnpm install          # também gera o cliente do Prisma
cp .env.example .env  # e preencha com os dados do Supabase (veja abaixo)
pnpm dev              # http://localhost:3000
```

O site lê o catálogo do banco, então o `.env` precisa estar preenchido para rodar `pnpm dev` e `pnpm build`.

## Banco de dados (Supabase + Prisma)

### Primeira configuração

1. Crie um projeto em [supabase.com](https://supabase.com) (região **South America (São Paulo)**) e guarde a senha do banco.
2. No painel do projeto, clique em **Connect** → aba **ORMs** → **Prisma** e copie as URLs para o `.env`:
   - `DATABASE_URL`: *Transaction pooler* (porta 6543), usada pelo site.
   - `DIRECT_URL`: *Session pooler* (porta 5432), usada pelas migrations.
3. Crie as tabelas e cadastre os produtos de exemplo:
   ```bash
   pnpm db:deploy   # aplica as migrations (cria as tabelas)
   pnpm db:seed     # insere categorias e produtos de exemplo
   ```

### Editando produtos

- Pelo painel do Supabase: **Table Editor** → tabelas `products` e `categories`.
- O campo `badge` é o selo sobre a foto do card (ex.: "Meio amargo"). A cor da bolinha vem do texto: *branco*, *leite*, *café*, fruta (*morango*, *maracujá*...) ou *amargo*/*cacau*; outros textos ficam dourados. Vazio = sem selo.
- Ou localmente: `pnpm db:studio`.

Alterações aparecem no site em 1 a 2 minutos, sem novo deploy (`cacheLife("minutes")` em `src/lib/catalog.ts`).

### Scripts

| Comando | O que faz |
| --- | --- |
| `pnpm db:migrate` | Cria uma nova migration após alterar `prisma/schema.prisma` (desenvolvimento) |
| `pnpm db:deploy` | Aplica migrations pendentes (produção / primeiro uso) |
| `pnpm db:seed` | Insere os dados de exemplo (não sobrescreve o que já existe) |
| `pnpm db:storage` | Cria/ajusta o bucket `produtos` do Storage (`prisma/storage.sql`) |
| `pnpm db:studio` | Abre o Prisma Studio para ver/editar dados |
| `pnpm fotos` | Envia as fotos da pasta `fotos/` para o Storage (veja abaixo) |
| `pnpm db:generate` | Regenera o cliente do Prisma (já roda no `install` e no `build`) |

### Segurança

O Supabase expõe as tabelas do schema `public` por uma API acessível com a chave pública. A migration inicial **ativa o RLS** (Row Level Security) em todas as tabelas, sem políticas, bloqueando esse acesso. O site acessa o banco pelo Prisma, que não é afetado. **Ao criar novas tabelas, ative o RLS nelas também.**

## Fotos dos produtos (Supabase Storage)

As fotos ficam no bucket público **`produtos`** do Supabase Storage (criado com `pnpm db:storage`). No banco, o campo `image` do produto guarda só o **nome do arquivo** no bucket; `src/lib/storage.ts` monta a URL pública e o `next/image` otimiza a foto para cada tela.

### Enviando fotos com `pnpm fotos` (recomendado)

1. Uma vez só: copie a **chave secreta** em Supabase → **Project Settings** → **API Keys** (começa com `sb_secret_`) para `SUPABASE_SECRET_KEY` no `.env`.
2. Coloque as fotos na pasta `fotos/` (fora do git) com o **slug do produto** no nome: `fotos/trufa-tradicional.jpg`. Rode `pnpm fotos` com a pasta vazia para ver a lista de slugs.
3. Rode `pnpm fotos`. Cada foto é girada conforme a câmera, reduzida para até 1600 px, convertida para WebP, limpa dos metadados (inclusive a localização GPS do celular), enviada e ligada ao produto.

Para trocar uma foto, substitua o arquivo e rode de novo: a versão anterior é apagada do bucket. Aceita JPEG, PNG, WebP e AVIF (fotos HEIC do iPhone: no Mac, botão direito → Ações Rápidas → Converter Imagem).

### Pelo painel do Supabase

**Storage** → `produtos` → **Upload file**; depois, em **Table Editor** → `products`, escreva o nome do arquivo no campo `image`. Para trocar a foto, envie com **outro nome** (o site guarda as imagens em cache por algumas horas). Nesse caminho a foto vai sem tratamento: prefira o `pnpm fotos`.

Sem foto, o card mostra uma ilustração no lugar.

## Estrutura

```
prisma/
├── schema.prisma           # Modelos do banco (categorias, produtos)
├── migrations/             # Histórico de alterações do banco
├── seed.ts                 # Script do `pnpm db:seed`
├── seed-data.ts            # Catálogo de EXEMPLO (provisório)
└── storage.sql             # Bucket "produtos" do Storage (`pnpm db:storage`)
scripts/fotos.ts            # Envio das fotos (`pnpm fotos`)
src/
├── app/                    # Rotas (App Router)
│   ├── page.tsx            # Início
│   ├── produtos/           # Catálogo e página de cada produto ([slug])
│   ├── carrinho/           # Carrinho
│   ├── sobre/ contato/     # Páginas institucionais
│   ├── layout.tsx          # Layout raiz (cabeçalho, rodapé, fontes, metadados)
│   └── globals.css         # Tema: cores e fontes da marca (tokens do Tailwind)
├── components/
│   ├── catalog/            # Filtros do catálogo (lateral no computador, modal no celular)
│   ├── layout/             # Header, Footer, navegação
│   ├── product/            # Card, grade, imagem e botões de adicionar (seletor − qtd + nos cards)
│   ├── cart/               # Ícone do carrinho, barra "Ver sacola" (celular) e tela do carrinho
│   ├── motion/             # Animações: Reveal (surge ao rolar) e PageTransition
│   └── ui/                 # Botão, Container, campo de quantidade, avisos (toaster)...
├── config/site.ts          # Nome, descrição, contatos e menu
├── generated/prisma/       # Cliente do Prisma (gerado, fora do git)
├── lib/
│   ├── catalog.ts          # Consultas do catálogo (com cache)
│   ├── catalog-filters.ts  # Filtros/ordenação do catálogo e leitura/escrita na URL
│   ├── prisma.ts           # Conexão com o banco
│   ├── storage.ts          # URL pública das fotos no Supabase Storage
│   ├── cart-store.ts       # Carrinho no navegador (localStorage)
│   ├── fly-to-cart.ts      # Animação da trufa voando até o carrinho
│   ├── quantity.ts         # Textos de unidade ("por unidade", "4 sabores")
│   ├── toast-store.ts      # Avisos rápidos ("Adicionado ao carrinho")
│   └── format.ts           # Formatação de preços em R$
└── types/product.ts        # Tipos de produto e categoria usados pelas páginas
```

## Convenções

- Preços sempre em **centavos** (`priceInCents: 650` = R$ 6,50); use `formatPrice()` para exibir.
- Cores da marca como utilitários do Tailwind: `bg-cacau-900`, `text-dourado`, `bg-creme`, `border-borda`.
- Fontes: `font-display` (Playfair Display, títulos) e `font-sans` (Inter, texto).
- Páginas leem dados só por `src/lib/catalog.ts`, que usa `"use cache"` para manter tudo pré-renderizado.
- Filtros do catálogo ficam na URL (`/produtos?categoria=trufas&min=10&max=30&ordem=menor-preco`); links para uma categoria usam `?categoria=<slug>`.

## Próximos passos

- [ ] Fotos reais dos produtos (estrutura pronta: `pnpm fotos`)
- [ ] Catálogo real (preços, sabores, descrições)
- [ ] Finalização do pedido / pagamento
- [ ] Contatos reais em `src/config/site.ts` e textos da página Sobre
- [ ] Domínio, `metadataBase`, imagens de compartilhamento (Open Graph) e deploy
