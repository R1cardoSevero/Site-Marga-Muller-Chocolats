import type { Metadata } from "next";
import Image from "next/image";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";

export const metadata: Metadata = {
  title: "Sobre",
  description: "Quem faz a Marga Muller Chocolats: a Marga, à mão, em pequenas fornadas.",
};

/*
 * TODO: completar com a história real da Marga (como começou, o que inspirou a
 * primeira trufa, como é o processo, cuidados com a embalagem). Só fatos
 * confirmados: nada de ingredientes ou origem do chocolate sem a confirmação da
 * dona (PRODUCT.md).
 */
export default function AboutPage() {
  return (
    <PageTransition>
      <PageHeader
        title="Nossa história"
        description="Por trás da Marga Muller Chocolats está a Marga, que faz tudo à mão, em pequenas fornadas."
      />
      <Container className="grid items-center gap-10 py-14 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-16 md:py-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/3] max-w-sm overflow-hidden rounded-3xl bg-cacau-100 md:aspect-square md:max-w-none">
            <Image
              src="/fotos/marga-retrato.webp"
              alt="A Marga de dólmã e touca de confeiteira"
              fill
              preload
              sizes="(min-width: 768px) 40vw, 24rem"
              className="object-cover object-[50%_25%]"
            />
          </div>
        </Reveal>

        <Reveal delay={80} className="max-w-xl">
          <div className="space-y-5 leading-relaxed text-cacau-700">
            <p>
              Cada trufa e cada docinho que você vê no site passou pelas mãos dela. Não é
              produção de fábrica: são poucas peças por vez, feitas uma a uma.
            </p>
            <p>Em breve, a Marga conta aqui como tudo começou.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/produtos" size="lg">
              Ver produtos
            </ButtonLink>
            <ButtonLink href="/contato" variant="outline" size="lg">
              Encomendas para eventos
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </PageTransition>
  );
}
