/*
 * Dados iniciais de EXEMPLO usados por `pnpm db:seed` para popular o banco.
 * Nomes, descrições e preços são provisórios. Depois de importados, edite
 * direto no banco (Supabase → Table Editor) ou com `pnpm db:studio`.
 * A ordem dos itens aqui vira a ordem de exibição no site.
 */

interface SeedCategory {
  slug: string;
  name: string;
  description: string;
}

interface SeedProduct {
  slug: string;
  name: string;
  /** Slug da categoria. */
  category: string;
  shortDescription: string;
  description: string;
  priceInCents: number;
  details?: string;
  /** Selo sobre a foto do card (ex.: "Meio amargo"). */
  badge?: string;
  featured?: boolean;
  available: boolean;
}

export const categories: SeedCategory[] = [
  {
    slug: "trufas",
    name: "Trufas",
    description: "Ganache cremosa envolta em chocolate nobre.",
  },
  {
    slug: "bombons",
    name: "Bombons",
    description: "Recheios especiais em casquinhas de chocolate.",
  },
  {
    slug: "barras",
    name: "Barras",
    description: "Chocolates em barra, do ao leite ao 70% cacau.",
  },
  {
    slug: "presentes",
    name: "Presentes",
    description: "Caixas e kits para presentear quem você ama.",
  },
];

export const products: SeedProduct[] = [
  {
    slug: "trufa-tradicional",
    name: "Trufa Tradicional",
    category: "trufas",
    shortDescription: "Ganache de chocolate meio amargo.",
    description:
      "Nossa trufa clássica: ganache aveludada de chocolate meio amargo, coberta com chocolate e finalizada com cacau em pó.",
    priceInCents: 650,
    details: "1 unidade · 20 g",
    badge: "Meio amargo",
    featured: true,
    available: true,
  },
  {
    slug: "trufa-maracuja",
    name: "Trufa de Maracujá",
    category: "trufas",
    shortDescription: "Ganache de chocolate branco com maracujá.",
    description:
      "O equilíbrio entre a doçura do chocolate branco e a acidez do maracujá, envolta em chocolate ao leite.",
    priceInCents: 700,
    details: "1 unidade · 20 g",
    badge: "Chocolate branco",
    featured: true,
    available: true,
  },
  {
    slug: "trufa-cafe",
    name: "Trufa de Café",
    category: "trufas",
    shortDescription: "Ganache com café especial.",
    description:
      "Ganache de chocolate meio amargo infusionada com café especial, para quem ama um sabor intenso.",
    priceInCents: 700,
    details: "1 unidade · 20 g",
    badge: "Café especial",
    available: true,
  },
  {
    slug: "trufa-avela",
    name: "Trufa de Avelã",
    category: "trufas",
    shortDescription: "Ganache de chocolate ao leite com avelã.",
    description:
      "Chocolate ao leite com pasta de avelã tostada, coberta com pedacinhos crocantes de avelã.",
    priceInCents: 750,
    details: "1 unidade · 20 g",
    badge: "Ao leite",
    featured: true,
    available: true,
  },
  {
    slug: "bombom-morango",
    name: "Bombom de Morango",
    category: "bombons",
    shortDescription: "Morango fresco com ganache.",
    description:
      "Morango fresco envolvido em ganache de chocolate branco e casquinha de chocolate ao leite.",
    priceInCents: 900,
    details: "1 unidade · 30 g",
    badge: "Fruta fresca",
    available: true,
  },
  {
    slug: "bombom-caramelo-salgado",
    name: "Bombom de Caramelo Salgado",
    category: "bombons",
    shortDescription: "Caramelo cremoso com flor de sal.",
    description:
      "Casquinha de chocolate meio amargo com recheio de caramelo cremoso e um toque de flor de sal.",
    priceInCents: 850,
    details: "1 unidade · 25 g",
    badge: "Flor de sal",
    available: true,
  },
  {
    slug: "barra-70-cacau",
    name: "Barra 70% Cacau",
    category: "barras",
    shortDescription: "Intenso, com notas frutadas.",
    description:
      "Chocolate 70% cacau de sabor intenso e notas frutadas, ideal para quem prefere menos açúcar.",
    priceInCents: 2400,
    details: "100 g",
    badge: "70% cacau",
    available: true,
  },
  {
    slug: "barra-ao-leite-amendoas",
    name: "Barra ao Leite com Amêndoas",
    category: "barras",
    shortDescription: "Chocolate ao leite com amêndoas tostadas.",
    description:
      "Chocolate ao leite cremoso com amêndoas inteiras tostadas na medida certa.",
    priceInCents: 2600,
    details: "100 g",
    badge: "Ao leite",
    available: true,
  },
  {
    slug: "caixa-degustacao-6",
    name: "Caixa Degustação",
    category: "presentes",
    shortDescription: "6 trufas sortidas.",
    description:
      "Uma seleção com 6 trufas sortidas para conhecer nossos sabores. Embalagem pronta para presente.",
    priceInCents: 3900,
    details: "Caixa com 6 unidades · 120 g",
    badge: "6 sabores",
    featured: true,
    available: true,
  },
  {
    slug: "caixa-presente-12",
    name: "Caixa Presente",
    category: "presentes",
    shortDescription: "12 trufas sortidas em caixa especial.",
    description:
      "12 trufas sortidas em caixa especial com laço, perfeita para datas comemorativas.",
    priceInCents: 7400,
    details: "Caixa com 12 unidades · 240 g",
    badge: "12 trufas",
    available: true,
  },
];
