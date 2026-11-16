import { ViewTransition } from "react";

/**
 * Anima a troca de páginas: o conteúdo antigo some e o novo sobe suavemente
 * (classes .pagina-sai/.pagina-entra em globals.css).
 *
 * Use em cada page.tsx — no layout não funciona, porque ele não é desmontado
 * na navegação. Sem suporte do navegador, a página só troca, sem animar.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="pagina-entra" exit="pagina-sai" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
