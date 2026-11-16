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
- Ou localmente: `pnpm db:studio`.

Alterações aparecem no site em 1 a 2 minutos, sem novo deploy (`cacheLife("minutes")` em `src/lib/catalog.ts`).

### Scripts

| Comando | O que faz |
| --- | --- |
| `pnpm db:migrate` | Cria uma nova migration após alterar `prisma/schema.prisma` (desenvolvimento) |
| `pnpm db:deploy` | Aplica migrations pendentes (produção / primeiro uso) |
| `pnpm db:seed` | Insere os dados de exemplo (não sobrescreve o que já existe) |
| `pnpm db:studio` | Abre o Prisma Studio para ver/editar dados |
| `pnpm db:generate` | Regenera o cliente do Prisma (já roda no `install` e no `build`) |

### Segurança

O Supabase expõe as tabelas do schema `public` por uma API acessível com a chave pública. A migration inicial **ativa o RLS** (Row Level Security) em todas as tabelas, sem políticas, bloqueando esse acesso. O site acessa o banco pelo Prisma, que não é afetado. **Ao criar novas tabelas, ative o RLS nelas também.**

## Estrutura

```
prisma/
├── schema.prisma           # Modelos do banco (categorias, produtos)
├── migrations/             # Histórico de alterações do banco
├── seed.ts                 # Script do `pnpm db:seed`
└── seed-data.ts            # Catálogo de EXEMPLO (provisório)
src/
├── app/                    # Rotas (App Router)
│   ├── page.tsx            # Início
│   ├── produtos/           # Catálogo e página de cada produto ([slug])
│   ├── carrinho/           # Carrinho
│   ├── sobre/ contato/     # Páginas institucionais
│   ├── layout.tsx          # Layout raiz (cabeçalho, rodapé, fontes, metadados)
│   └── globals.css         # Tema: cores e fontes da marca (tokens do Tailwind)
├── components/
│   ├── layout/             # Header, Footer, navegação
│   ├── product/            # Card, grade, imagem, botão e modal de adicionar (quick-add)
│   ├── cart/               # Ícone do carrinho e tela do carrinho
│   ├── motion/             # Animações: Reveal (surge ao rolar) e PageTransition
│   └── ui/                 # Botão, Container, campo de quantidade, avisos (toaster)...
├── config/site.ts          # Nome, descrição, contatos e menu
├── generated/prisma/       # Cliente do Prisma (gerado, fora do git)
├── lib/
│   ├── catalog.ts          # Consultas do catálogo (com cache)
│   ├── prisma.ts           # Conexão com o banco
│   ├── cart-store.ts       # Carrinho no navegador (localStorage)
│   ├── fly-to-cart.ts      # Animação da trufa voando até o carrinho
│   ├── quantity.ts         # Textos e atalhos de quantidade (meia dúzia, dúzia...)
│   ├── toast-store.ts      # Avisos rápidos ("Adicionado ao carrinho")
│   └── format.ts           # Formatação de preços em R$
└── types/product.ts        # Tipos de produto e categoria usados pelas páginas
```

## Convenções

- Preços sempre em **centavos** (`priceInCents: 650` = R$ 6,50); use `formatPrice()` para exibir.
- Cores da marca como utilitários do Tailwind: `bg-cacau-900`, `text-dourado`, `bg-creme`, `border-borda`.
- Fontes: `font-display` (Playfair Display, títulos) e `font-sans` (Inter, texto).
- Páginas leem dados só por `src/lib/catalog.ts`, que usa `"use cache"` para manter tudo pré-renderizado.

## Próximos passos

- [ ] Fotos reais dos produtos (Supabase Storage ou `public/produtos/`, no campo `image`)
- [ ] Catálogo real (preços, sabores, descrições)
- [ ] Finalização do pedido / pagamento
- [ ] Contatos reais em `src/config/site.ts` e textos da página Sobre
- [ ] Domínio, `metadataBase`, imagens de compartilhamento (Open Graph) e deploy
