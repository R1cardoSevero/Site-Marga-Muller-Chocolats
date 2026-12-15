@AGENTS.md

# Marga Muller Chocolats

E-commerce de trufas e chocolates artesanais. Next.js 16 (App Router, Cache Components + Partial Prefetching), TypeScript, Tailwind v4.

- Todo texto visível ao usuário é em português do Brasil; moeda BRL.
- Preços em centavos (`priceInCents`), exibidos com `formatPrice()` de `src/lib/format.ts`.
- Banco: PostgreSQL no Supabase via Prisma 7 (gerador `prisma-client` em `src/generated/prisma`, adapter `@prisma/adapter-pg`, config em `prisma.config.ts`). `DATABASE_URL` = transaction pooler (site); `DIRECT_URL` = session pooler (migrations/seed).
- Dados do catálogo só via `src/lib/catalog.ts` (funções com `"use cache"` + `cacheLife("minutes")` + `cacheTag("catalogo")`); páginas usam os tipos de `src/types/product.ts`, não os do Prisma.
- Toda tabela nova no schema `public` precisa de `ENABLE ROW LEVEL SECURITY` na migration (o Supabase expõe `public` pela Data API com a chave pública).
- Fotos: bucket público `produtos` do Supabase Storage (`prisma/storage.sql`, `pnpm db:storage`). `products.image` guarda só o nome do arquivo; `src/lib/storage.ts` monta a URL (usado em `catalog.ts` e no `remotePatterns` do `next.config.ts`). Envio com `pnpm fotos` (`scripts/fotos.ts`: pasta `fotos/` fora do git, arquivo = slug, sharp → WebP 1600 px sem EXIF, nome com hash do conteúdo).
- `prisma/seed-data.ts` é catálogo de exemplo; o seed só cria o que falta (não sobrescreve edições).
- Cache Components: `new Date()`/`Math.random()` em Server Components precisam de `"use cache"` ou `connection()` + `<Suspense>`; `dynamicParams`/`revalidate`/`dynamic` não existem nesse modo.
- Filtros de `/produtos`: estado na URL (`src/lib/catalog-filters.ts`, funções puras), aplicados no navegador por `CatalogBrowser` (`useSearchParams` dentro de `<Suspense>`; o fallback `CatalogFallback` é o catálogo completo no HTML pré-renderizado). Escrever na URL com `window.history.replaceState` e, em controles contínuos (busca, faixa de preço), com atraso (o Safari bloqueia trocas de URL em excesso).
- Cards de produto (`ProductCard`): design "Cards de Trufas" (canvas no claude.ai). Celular = linha compacta; `sm+` = card vertical com selo (`products.badge`). O link do nome cobre o card (`after:inset-0`); o `CartStepper` (Adicionar → − qtd +, direto no carrinho) fica por cima com `z-10`. O carrinho (`CartView`) usa o mesmo `ProductCard`, com `quantity` (total do item), `stepper` (`QuantityInput`, mín. 1) e `corner` (lixeira); o que vai nesses slots precisa de `relative z-10`. Barra "Ver sacola" no celular: `CartBar` no layout (aparece quando o carrinho muda e some após 7 s).
- Carrinho é client-side (`src/lib/cart-store.ts`, `useSyncExternalStore` + localStorage); só importar em Client Components.
- Tokens de cor/fonte ficam em `src/app/globals.css` (`@theme`). Não use cores soltas (hex) nos componentes.
- Animações: tokens `animate-*`/`ease-suave` em `globals.css`; `<Reveal>` (surge ao rolar) e `<PageTransition>` (em cada `page.tsx`, não no layout) ficam em `src/components/motion/`. Tudo respeita `prefers-reduced-motion` (regra global em `globals.css`; animações em JS checam `matchMedia`).
- Gerenciador de pacotes: **pnpm** (nunca npm/yarn; não criar `package-lock.json`). Adicionar dependências com `pnpm add`.
- Antes de concluir mudanças: `pnpm lint` e `pnpm build`.
