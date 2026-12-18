import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

/* Fica fora do grupo (loja) para valer em qualquer endereço; por isso traz o
   cabeçalho e o rodapé da loja consigo. */
export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <Container className="flex flex-col items-center py-28 text-center">
          <h1 className="font-display text-4xl text-cacau-950">Página não encontrada</h1>
          <p className="mt-4 text-cacau-600">
            A página que você procura não existe ou foi removida.
          </p>
          <ButtonLink href="/" className="mt-8">
            Voltar para o início
          </ButtonLink>
        </Container>
      </main>
      <Footer />
    </>
  );
}
