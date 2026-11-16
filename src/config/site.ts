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
 * Os contatos estão vazios até termos os dados reais — o site esconde o que estiver vazio.
 */
export const siteConfig: SiteConfig = {
  name: "Marga Muller Chocolats",
  description:
    "Trufas, bombons e chocolates artesanais feitos à mão com ingredientes selecionados.",
  contact: {
    whatsapp: "",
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
