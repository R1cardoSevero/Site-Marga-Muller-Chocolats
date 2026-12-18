/*
 * Catálogo inicial usado por `pnpm db:seed` para popular o banco.
 *
 * Trufas e docinhos seguem o cardápio da Marga Müller Chocolat (nov/2026):
 * mini trufas R$ 240,00 o cento, trufas de ganache e de chocolate branco
 * R$ 260,00 o cento, docinhos gourmet R$ 165,00 o cento. Cone casadinho,
 * barra e os itens de Natal não estão no cardápio: preços sugeridos, a confirmar
 * com a Marga.
 *
 * Depois de importados, edite direto no banco (Supabase → Table Editor) ou com
 * `pnpm db:studio`. A ordem dos itens aqui vira a ordem de exibição no site.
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
  /** Selo sobre a foto do card (ex.: "Maracujá"). */
  badge?: string;
  featured?: boolean;
  available: boolean;
}

export const categories: SeedCategory[] = [
  {
    slug: "trufas",
    name: "Trufas",
    description: "Trufas e mini trufas por cento, para festas e encomendas.",
  },
  {
    slug: "docinhos",
    name: "Docinhos gourmet",
    description: "Docinhos de festa, vendidos por cento.",
  },
  {
    slug: "chocolates",
    name: "Cones e barras",
    description: "Cone casadinho e barra de chocolate, por unidade.",
  },
  {
    slug: "presentes",
    name: "Presentes",
    description: "Caixinha e medalhão de chocolate para presentear.",
  },
];

const CENTO = "Cento · 100 unidades";
const OUTRAS_QUANTIDADES = "Para outras quantidades, combine com a Marga pelo WhatsApp.";

/** Mini trufa do cardápio: R$ 240,00 o cento. */
function miniTrufa(slug: string, sabor: string, badge: string, featured = false): SeedProduct {
  return {
    slug,
    name: `Mini trufa ${sabor}`,
    category: "trufas",
    shortDescription: "Cento com 100 mini trufas.",
    description: `Mini trufas ${sabor}, feitas à mão pela Marga e vendidas por cento. Boas para festas, lembrancinhas e mesas de doces. ${OUTRAS_QUANTIDADES}`,
    priceInCents: 24000,
    details: CENTO,
    badge,
    featured,
    available: true,
  };
}

/** Docinho gourmet do cardápio: R$ 165,00 o cento. */
function docinho(slug: string, name: string, plural: string, badge: string, featured = false): SeedProduct {
  return {
    slug,
    name,
    category: "docinhos",
    shortDescription: `Cento com 100 ${plural}.`,
    description: `${name} feito à mão pela Marga, vendido por cento, em forminhas, pronto para a mesa da festa. ${OUTRAS_QUANTIDADES}`,
    priceInCents: 16500,
    details: CENTO,
    badge,
    featured,
    available: true,
  };
}

export const products: SeedProduct[] = [
  {
    slug: "trufa-tradicional",
    name: "Trufa tradicional",
    category: "trufas",
    shortDescription: "Cento com 100 trufas de ganache.",
    description: `A trufa clássica da Marga: recheio de ganache, cobertura de chocolate e o fio decorado por cima. Vendida por cento, para festas, lembrancinhas e encomendas. ${OUTRAS_QUANTIDADES}`,
    priceInCents: 26000,
    details: CENTO,
    badge: "Ganache",
    featured: true,
    available: true,
  },
  {
    slug: "trufa-chocolate-branco",
    name: "Trufa de chocolate branco",
    category: "trufas",
    shortDescription: "Cento com 100 trufas de chocolate branco.",
    description: `Trufa coberta de chocolate branco, com o fio decorado por cima. Vendida por cento, para festas, lembrancinhas e encomendas. ${OUTRAS_QUANTIDADES}`,
    priceInCents: 26000,
    details: CENTO,
    badge: "Chocolate branco",
    available: true,
  },
  miniTrufa("mini-trufa-leite-condensado", "de leite condensado", "Leite condensado"),
  miniTrufa("mini-trufa-brigadeiro", "de brigadeiro", "Brigadeiro"),
  miniTrufa("mini-trufa-cafe", "de café", "Café"),
  miniTrufa("mini-trufa-amendoim", "de amendoim", "Amendoim"),
  miniTrufa("mini-trufa-maracuja", "de maracujá", "Maracujá", true),
  miniTrufa("mini-trufa-limao", "de limão", "Limão"),
  miniTrufa("mini-trufa-morango", "de morango", "Morango"),
  docinho("docinho-de-coco", "Docinho de coco", "docinhos de coco", "Coco", true),
  docinho("docinho-de-amendoim", "Docinho de amendoim", "docinhos de amendoim", "Amendoim"),
  docinho("brigadeiro", "Brigadeiro", "brigadeiros", "Granulado"),
  docinho("branquinho", "Branquinho", "branquinhos", "Brigadeiro branco"),
  docinho("docinho-de-churros", "Docinho de churros", "docinhos de churros", "Doce de leite"),
  {
    slug: "cone-casadinho",
    name: "Cone casadinho",
    category: "chocolates",
    shortDescription: "Casquinha recheada, embalada com laço.",
    description:
      "Cone de casquinha recheado, sabor casadinho, embalado com laço e o rótulo da Marga Müller Chocolat. Bom para lembrancinha ou para comer na hora.",
    priceInCents: 1000,
    details: "1 unidade",
    badge: "Casadinho",
    featured: true,
    available: true,
  },
  {
    slug: "barra-de-chocolate",
    name: "Barra de chocolate",
    category: "chocolates",
    shortDescription: "Barra de chocolate feita à mão.",
    description: "Barra de chocolate em gomos, feita à mão pela Marga e embalada para presente.",
    priceInCents: 3000,
    details: "1 barra",
    available: true,
  },
  {
    slug: "caixa-de-natal",
    name: "Caixa de Natal",
    category: "presentes",
    shortDescription: "4 trufas e 1 medalhão decorado.",
    description:
      "Caixinha de Natal com quatro trufas embrulhadas em papel vermelho e verde e um medalhão de chocolate decorado com azevinho.",
    priceInCents: 3000,
    details: "Caixa com 5 peças",
    badge: "Natal",
    available: true,
  },
  {
    slug: "medalhao-de-natal",
    name: "Medalhão de Natal",
    category: "presentes",
    shortDescription: "Chocolate decorado com azevinho.",
    description:
      "Medalhão de chocolate decorado com azevinho e pó dourado, embalado em saquinho com laço. Lembrancinha de Natal pronta para dar.",
    priceInCents: 1200,
    details: "1 unidade",
    badge: "Natal",
    available: true,
  },
];
