import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Conheça a história da Marga Muller Chocolats.",
};

// TODO: substituir os textos provisórios pela história real da marca.
export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader eyebrow="Sobre nós" title="Nossa história" />
      <Container className="py-14">
        <Reveal className="max-w-2xl space-y-6 leading-relaxed text-cacau-700">
          <p>
            [Texto provisório] Espaço para contar como a Marga Muller Chocolats começou: quem
            está por trás das receitas, o que inspirou a primeira trufa e o que torna os
            produtos especiais.
          </p>
          <p>
            [Texto provisório] Aqui também vale falar sobre o processo artesanal, a escolha
            dos ingredientes e o cuidado em cada embalagem.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <ButtonLink href="/produtos" className="mt-10" size="lg">
            Conheça os produtos
          </ButtonLink>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
