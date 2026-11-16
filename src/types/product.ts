/*
 * Tipos usados pelas páginas. São independentes do Prisma: src/lib/catalog.ts
 * converte as linhas do banco para estes formatos.
 */

export interface Category {
  slug: string;
  name: string;
  description: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Slug da categoria (ex.: "trufas"). */
  category: string;
  /** Frase curta exibida no card do produto. */
  shortDescription: string;
  description: string;
  /** Preço em centavos (ex.: 650 = R$ 6,50) para evitar erros de arredondamento. */
  priceInCents: number;
  /** Peso, quantidade ou tamanho (ex.: "Caixa com 6 unidades · 90 g"). */
  details?: string;
  /** Caminho em /public ou URL externa. Sem imagem, exibimos um placeholder. */
  image?: string;
  featured: boolean;
}
