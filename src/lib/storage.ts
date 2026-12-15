/*
 * Fotos dos produtos no Supabase Storage (bucket público "produtos", criado
 * por prisma/storage.sql).
 *
 * No banco, `products.image` guarda só o nome do arquivo no bucket
 * (ex.: "trufa-tradicional-1a2b3c4d5e.webp"), e aqui ele vira a URL pública.
 * Também aceita uma URL completa (https://...) ou um caminho em /public ("/x.jpg").
 *
 * Usado pelo site (src/lib/catalog.ts), pelo next.config.ts e pelo scripts/fotos.ts.
 */

export const PRODUCT_IMAGES_BUCKET = "produtos";

/** URL do projeto no Supabase, sem barra no final (ou undefined se não configurada). */
export function supabaseUrl(): string | undefined {
  return process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/+$/, "") || undefined;
}

/** Endereço público da pasta do bucket, ex.: https://xyz.supabase.co/storage/v1/object/public/produtos */
export function productImagesBaseUrl(): string | undefined {
  const url = supabaseUrl();
  return url && `${url}/storage/v1/object/public/${PRODUCT_IMAGES_BUCKET}`;
}

/** Converte o valor de `products.image` na URL usada pelo <Image>. */
export function resolveProductImage(image: string | null | undefined): string | undefined {
  const value = image?.trim();
  if (!value) return undefined;
  if (value.startsWith("/") || /^https?:\/\//.test(value)) return value;

  const base = productImagesBaseUrl();
  // Sem NEXT_PUBLIC_SUPABASE_URL não dá para montar a URL: mostra o placeholder.
  if (!base) return undefined;
  return `${base}/${value.split("/").map(encodeURIComponent).join("/")}`;
}
