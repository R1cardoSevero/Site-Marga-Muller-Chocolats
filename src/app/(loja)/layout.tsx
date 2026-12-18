import { CartBar } from "@/components/cart/cart-bar";
import { BackToTop } from "@/components/layout/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { SeasonBar } from "@/components/season/season-bar";
import { Toaster } from "@/components/ui/toaster";
import { getActiveSeason } from "@/lib/seasons";

/*
 * Layout da loja. Com uma data comemorativa no ar (painel /admin), o
 * data-season troca as cores dos enfeites (globals.css) e a faixa da data
 * aparece acima do cabeçalho. No Natal, a neve assenta em cima dos cards,
 * botões, cabeçalho e rodapé (data-acumula, globals.css).
 */
export default async function StoreLayout({ children }: { children: React.ReactNode }) {
  const season = await getActiveSeason();

  return (
    <div data-season={season?.definition.slug} className="flex flex-1 flex-col">
      {season && <SeasonBar season={season} />}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <Toaster />
      <CartBar />
      <BackToTop />
    </div>
  );
}
