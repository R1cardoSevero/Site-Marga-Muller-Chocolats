import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center py-28 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-dourado">Erro 404</p>
      <h1 className="mt-3 font-display text-4xl text-cacau-950">Página não encontrada</h1>
      <p className="mt-4 text-cacau-600">
        A página que você procura não existe ou foi removida.
      </p>
      <ButtonLink href="/" className="mt-8">
        Voltar para o início
      </ButtonLink>
    </Container>
  );
}
