import type { Metadata } from "next";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";
import { PageHeader } from "@/components/ui/page-header";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Contato",
  description: "Fale com a Marga Muller Chocolats.",
};

export default function ContactPage() {
  const { whatsapp, instagram, email } = siteConfig.contact;

  const channels: { label: string; value: string; href: string }[] = [];
  if (whatsapp) {
    channels.push({ label: "WhatsApp", value: "Enviar mensagem", href: `https://wa.me/${whatsapp}` });
  }
  if (instagram) {
    channels.push({ label: "Instagram", value: `@${instagram}`, href: `https://instagram.com/${instagram}` });
  }
  if (email) {
    channels.push({ label: "E-mail", value: email, href: `mailto:${email}` });
  }

  return (
    <PageTransition>
      <PageHeader
        title="Fale com a gente"
        description="Dúvidas, encomendas especiais ou pedidos para eventos? Entre em contato."
      />
      <Container className="py-14">
        {channels.length > 0 ? (
          <ul className="grid gap-4 sm:grid-cols-3">
            {channels.map((channel, index) => (
              <li key={channel.label}>
                <Reveal delay={index * 80}>
                  <a
                    href={channel.href}
                    className="block rounded-2xl border border-borda bg-white p-6 transition duration-300 ease-suave hover:-translate-y-1 hover:border-cacau-300 hover:shadow-xl hover:shadow-cacau-900/10"
                  >
                    <p className="text-sm text-cacau-500">{channel.label}</p>
                    <p className="mt-1 font-display text-xl text-cacau-950">{channel.value}</p>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        ) : (
          <div className="max-w-2xl animate-surgir rounded-2xl border border-borda bg-white p-6 [animation-delay:160ms] sm:p-8">
            <h2 className="font-display text-2xl text-cacau-950">Canais de contato em breve</h2>
            <p className="mt-3 leading-relaxed text-cacau-700">
              WhatsApp, Instagram e e-mail aparecem aqui assim que estiverem no ar. Pedidos
              para casamentos, festas e brindes de empresa são feitos sob encomenda e
              combinados direto com a Marga.
            </p>
          </div>
        )}
      </Container>
    </PageTransition>
  );
}
