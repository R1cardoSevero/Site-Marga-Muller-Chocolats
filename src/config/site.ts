interface SiteConfig {
  name: string;
  description: string;
  contact: {
    /** Somente números, com DDI e DDD (ex.: "5511999999999"). */
    whatsapp?: string;
    /** Usuário sem o @ (ex.: "margamullerchocolats"). */
    instagram?: string;
    email?: string;
  };
  nav: { href: string; label: string }[];
}

/**
 * Informações gerais da marca, usadas no layout, metadados e páginas institucionais.
 * Contato vazio não aparece no site.
 */
export const siteConfig: SiteConfig = {
  name: "Marga Muller Chocolats",
  description:
    "Trufas, mini trufas e docinhos gourmet por cento, feitos à mão pela Marga para festas e encomendas.",
  contact: {
    // Recebe os pedidos do carrinho (src/lib/order-message.ts) e aparece em Contato.
    // TESTE: por enquanto é o número de quem desenvolve o site; antes de abrir a
    // loja, trocar pelo WhatsApp de quem vende.
    whatsapp: "5551985866147",
    instagram: "",
    email: "",
  },
  nav: [
    { href: "/", label: "Início" },
    { href: "/produtos", label: "Produtos" },
    { href: "/sobre", label: "Sobre" },
    { href: "/contato", label: "Contato" },
  ],
};
